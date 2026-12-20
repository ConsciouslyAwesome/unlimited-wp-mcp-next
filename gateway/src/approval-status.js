import { Denied, hash } from './security.js';
import { first, resolve, connection } from './store.js';

const opId=/^[a-f0-9]{48}$/;
const failed=new Set(['failed','state_changed','schedule_failed','job_authority_expired','job_payload_invalid','job_busy_not_started','denied']);
const uncertain=new Set(['host_failure','outcome_uncertain','uncertain']);
export function approvalLink(site,id) {
  return site.canonical_url+'/wp-admin/admin.php?page=unlimited-wp-mcp-next&approval='+id;
}
export function receiptPayload(result) {
  if(!result?.identity_matched||result.http!==200||result.body?.error||result.body?.result?.isError)
    throw new Denied('WordPress response could not be verified. Do not retry a mutation.',-32009);
  const content=result.body?.result?.content;
  if(!Array.isArray(content)||content.length!==1||content[0].type!=='text')throw new Denied('Unexpected WordPress response.');
  try { return JSON.parse(content[0].text); } catch { throw new Denied('Unexpected WordPress response.'); }
}
// Polling never consumes an approval or dispatches its original operation.
export async function approvalStatus(env,user,id,invoke) {
  if(typeof id!=='string'||!opId.test(id))throw new Denied('Unknown operation.');
  const scope=await first(env,'SELECT * FROM approval_scopes WHERE approval_hash=? AND user_id=?',await hash(id),user);
  if(!scope)throw new Denied('Unknown operation.');
  let site,c;
  try { site=await resolve(env,user,scope.site_id);c=await connection(env,user,site); }
  catch { throw new Denied('Operation is not available for this connection.'); }
  if(c.credential_id!==scope.credential_id||site.canonical_url!==scope.canonical_url)
    throw new Denied('Operation is not available for this connection.');
  const base={op_id:id,site_url:site.canonical_url,tool:scope.tool_name};
  let rows;
  try {
    rows=receiptPayload(await invoke(user,'operation_receipt',{site:site.site_id,operation_id:id},c.credential_id));
    if(!Array.isArray(rows)||rows.length>200||rows.some(r=>r.op_id!==id||r.operation!==scope.tool_name||typeof r.status!=='string'))
      throw new Denied('Unverified operation receipt.');
  } catch { return {...base,status:'uncertain',message:'Receipt unavailable. Inspect the site; do not replay.'}; }
  const last=rows.at(-1)?.status;
  const receipt=rows.map(r=>({status:r.status,created:r.created}));
  let status;
  if(last==='declined')status='declined';
  else if(last==='completed'||last==='previewed')status='executed';
  else if(failed.has(last))status='failed';
  else if(uncertain.has(last))status='uncertain';
  else if(last==='queued'||last==='started')status='executing';
  else if(scope.used||last==='consumed')status='uncertain';
  else if(last==='expired'||scope.expires_at<=Date.now())status='expired';
  else if(last==='approved')status='approved';
  else if(last==='approval_requested')status='pending';
  else status='uncertain';
  return {...base,status,receipt,execution_status:last||'unknown',
    ...(status==='pending'?{approval_url:approvalLink(site,id)}:{}),
    ...(status==='approved'?{message:'Approved. Repeat the original identical call once to execute.'}:{}),
    ...(status==='uncertain'?{message:'Outcome not established. Verify current state; do not replay.'}:{})};
}
