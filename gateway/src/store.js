import { alias, canonicalURL, Denied, endpoints, hash, open, seal, stable } from './security.js';
export const stmt=(env,sql,...args)=>env.DB.prepare(sql).bind(...args);
export const first=(env,sql,...args)=>stmt(env,sql,...args).first();
export const run=(env,sql,...args)=>stmt(env,sql,...args).run();
export async function all(env,sql,...args) { return (await stmt(env,sql,...args).all()).results; }
const siteSelector='WHERE s.user_id=? AND (s.site_id=? OR a.alias=?)';
const siteRegistry='FROM sites s LEFT JOIN site_aliases a ON a.user_id=s.user_id AND a.site_id=s.site_id';
function checkedSite(rows) {
  if(rows.length!==1) throw new Denied('Unknown or ambiguous site. Use list_sites and supply site explicitly.');
  const s=rows[0]; if(s.enabled!==1) throw new Denied('This site is disabled.');
  endpoints(s); return s;
}
export async function resolve(env,user,selector) {
  alias(selector);
  return checkedSite(await all(env,`SELECT DISTINCT s.* ${siteRegistry} ${siteSelector}`,user,selector,selector));
}
export function credentialScope(user,site,credential_id) { return {user,site_id:site.site_id,canonical_url:site.canonical_url,credential_id}; }
function checkedConnection(site,c) {
  if(!c || c.canonical_url!==site.canonical_url) throw new Denied('Connect this WordPress site from the gateway.',-32001);
  return c;
}
export async function connection(env,user,site) {
  return checkedConnection(site,await first(env,'SELECT * FROM oauth_connections WHERE user_id=? AND site_id=?',user,site.site_id));
}
// Each planning lookup is a fresh snapshot. Keep ambiguous and disconnected sites
// visible until the normal site, argument and connection checks run in order.
export async function resolvePlanRead(env,user,selector) {
  alias(selector);
  const rows=await all(env,`SELECT DISTINCT s.site_id AS registered_id,s.canonical_url AS registered_url,s.enabled,c.*
    ${siteRegistry} LEFT JOIN oauth_connections c ON c.user_id=s.user_id AND c.site_id=s.site_id
    ${siteSelector}`,user,selector,selector);
  const site=checkedSite(rows.map(r=>({site_id:r.registered_id,canonical_url:r.registered_url,enabled:r.enabled})));
  const grant=rows[0];
  return {site,connection:original=>checkedConnection(original,
    site.site_id===selector && site.canonical_url===original.canonical_url && grant.site_id===original.site_id ? grant : null)};
}
export async function recheckConnection(env,user,site,planning) {
  if(planning)return (await resolvePlanRead(env,user,site.site_id)).connection(site);
  await resolve(env,user,site.site_id);
  return connection(env,user,site);
}
export async function saveTokens(env,user,site,client_id,t,credential_id=crypto.randomUUID(),routing) {
  if(typeof t.access_token!=='string'||typeof t.refresh_token!=='string'||!t.access_token||!t.refresh_token) throw new Denied('OAuth token response is incomplete.',-32013);
  if(routing)endpoints(site,routing);
  const z=await seal(env,{a:t.access_token,r:t.refresh_token,...(routing?{routing}:{})},credentialScope(user,site,credential_id)),now=Date.now();
  await run(env,`INSERT INTO oauth_connections(user_id,site_id,credential_id,canonical_url,client_id,token_ciphertext,token_iv,expires_at,refresh_lock_until,connected_at,updated_at) VALUES(?,?,?,?,?,?,?,?,0,?,?)
    ON CONFLICT(user_id,site_id) DO UPDATE SET credential_id=excluded.credential_id,canonical_url=excluded.canonical_url,client_id=excluded.client_id,token_ciphertext=excluded.token_ciphertext,token_iv=excluded.token_iv,expires_at=excluded.expires_at,refresh_lock_until=0,updated_at=excluded.updated_at`,user,site.site_id,credential_id,site.canonical_url,client_id,z.ciphertext,z.iv,now+Math.min(86400,Math.max(1,Number(t.expires_in)||3600))*1000,now,now);
  return credential_id;
}
export async function bindApproval(env,user,site,name,args,c,data) {
  const now=Date.now(),expires=Number(data.expires)*1000;
  if(!/^[a-f0-9]{48}$/.test(data.approval_id||'') || !Number.isFinite(expires)||expires<=now||expires>now+601000) throw new Denied('Invalid upstream approval scope.',-32009);
  const url=new URL(data.approval_url);
  const expected=new URL(site.canonical_url+'/wp-admin/admin.php');
  if(url.origin!==expected.origin || url.pathname!==expected.pathname || url.searchParams.get('page')!=='unlimited-wp-mcp-next' || url.searchParams.get('approval')!==data.approval_id) throw new Denied('Approval hostname or identifier mismatch.',-32009);
  await run(env,'INSERT INTO approval_scopes(approval_hash,user_id,site_id,canonical_url,tool_name,arguments_hash,credential_id,created_at,expires_at,used) VALUES(?,?,?,?,?,?,?,?,?,0)',await hash(data.approval_id),user,site.site_id,site.canonical_url,name,await hash(stable(args)),c.credential_id,now,expires);
  return {site_id:site.site_id,canonical_url:site.canonical_url,hostname:url.hostname,tool:name,arguments_hash:await hash(stable(args)),created_at:now,expires_at:expires};
}
export async function consumeApproval(env,user,site,name,args,c,id) {
  if(typeof id!=='string'||!/^[a-f0-9]{48}$/.test(id)) throw new Denied('Invalid approval.',-32009);
  // Exact scope checks and one-use consumption occur atomically before any network request.
  const result=await run(env,`UPDATE approval_scopes SET used=1 WHERE approval_hash=? AND user_id=? AND site_id=? AND canonical_url=? AND tool_name=? AND arguments_hash=? AND credential_id=? AND expires_at>? AND used=0`,await hash(id),user,site.site_id,site.canonical_url,name,await hash(stable(args)),c.credential_id,Date.now());
  if(result.meta?.changes!==1) {
    const scoped=await first(env,'SELECT expires_at,used,tool_name,arguments_hash FROM approval_scopes WHERE approval_hash=? AND user_id=? AND site_id=? AND canonical_url=? AND credential_id=?',await hash(id),user,site.site_id,site.canonical_url,c.credential_id);
    if(scoped) {
      if(scoped.tool_name!==name||scoped.arguments_hash!==await hash(stable(args))) throw new Denied('Approval arguments or tool changed. Nothing was forwarded. Repeat the original exact call or request a fresh approval.',-32009);
      if(scoped.used) throw new Denied('Approval already consumed or execution outcome uncertain. Inspect its receipt and current state; do not replay.',-32009);
      if(scoped.expires_at<=Date.now()) throw new Denied('Approval expired. Request a fresh approval; nothing was forwarded.',-32009);
    }
    throw new Denied('Approval unavailable or invalid for this site, user or connection. Inspect any existing receipt before requesting a fresh approval.',-32009);
  }
}
