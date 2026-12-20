import assert from 'node:assert/strict';
import {test,afterEach} from 'node:test';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import gateway from '../src/index.js';
import {seed,DEFAULT_SITES} from './registry-fixtures.mjs';
import {saveTokens} from '../src/store.js';
import {hash} from '../src/security.js';

const user='owner',origin='https://gateway.example.com',originalFetch=globalThis.fetch,[A,B]=DEFAULT_SITES;
afterEach(()=>{globalThis.fetch=originalFetch;});
async function fixture() {
  const sql=new DatabaseSync(':memory:');
  for(const file of ['0000_multisite.sql','0001_interface_compat.sql','0002_connection_observations.sql','0004_fleet_jobs.sql','0005_saved_skills.sql','0006_upload_sessions.sql'])
    sql.exec(readFileSync(new URL('../drizzle/'+file,import.meta.url),'utf8'));
  const DB={sql,prepare(query){return{bind(...args){return{async first(){return sql.prepare(query).get(...args)||null;},async all(){return{results:sql.prepare(query).all(...args)};},async run(){return{meta:{changes:Number(sql.prepare(query).run(...args).changes)}};}};}};},async batch(statements){sql.exec('BEGIN');try{const results=[];for(const s of statements)results.push(await s.run());sql.exec('COMMIT');return results;}catch(e){sql.exec('ROLLBACK');throw e;}}};
  const env={DB,OAUTH_ENCRYPTION_KEY:Buffer.alloc(32,17).toString('base64')};
  await seed(env,user);
  for(const s of [A,B])await saveTokens(env,user,s,'client-'+s.alias,{access_token:'access-'+s.alias,refresh_token:'refresh-'+s.alias,expires_in:3600});
  return env;
}
async function rpc(env,name,args,who=user) {
  return (await gateway.fetch(new Request(origin+'/mcp',{method:'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':who},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})}),env)).json();
}
const payload=x=>JSON.parse(x.result.content[0].text);
async function tick(env){await gateway.scheduled({},env);}
const status=(env,id,who=user)=>rpc(env,'check_approval_status',{op_id:id},who);
const approval=(n)=>n.toString(16).padStart(48,'0');
function mock() {
  const sites=new Map([A,B].map(s=>[s.canonical_url,{site:s,versions:{plugin:'1.0',theme:'1.0',core:'6.9'},offers:{plugin:'2.0',theme:'2.0',core:'7.2'},receipts:new Map(),dispatches:[],requests:[],lose:false,badReceipt:false}]));
  let seq=0,reads=0;
  globalThis.fetch=async(url,init)=>{
    const s=sites.get(String(url).split('/wp-json/')[0]);
    assert.ok(s);assert.equal(init.headers.authorization,'Bearer access-'+s.site.alias);
    const q=JSON.parse(init.body),a=q.params.arguments;
    const out=(value,isError=false)=>new Response(JSON.stringify({jsonrpc:'2.0',id:q.id,result:{content:[{type:'text',text:JSON.stringify(value)}],isError}}));
    const cli=value=>out({exit_code:0,stdout:JSON.stringify(value)});
    if(q.params.name==='operation_receipt') {
      reads++;
      if(s.badReceipt)return out([{op_id:'f'.repeat(48),operation:'cli_run',status:'completed'}]);
      return out((s.receipts.get(a.operation_id)||[]).map(status=>({op_id:a.operation_id,operation:'cli_run',status,created:1})));
    }
    assert.equal(q.params.name,'cli_run');
    const [family,verb]=a.command.split(' ');
    if(a.command.endsWith('--dry-run')) {
      assert.equal(a.confirm_write,false);assert.equal(a.detach,undefined);
      return cli({dry_run:true,updates_available:s.versions[family]===s.offers[family]?[]:[{slug:'demo-'+family,current_version:s.versions[family],new_version:s.offers[family]}]});
    }
    if(verb==='list')return cli([{file:'demo-plugin/main.php',slug:'demo-theme',version:s.versions[family]}]);
    if(verb==='status')return cli({version:s.versions[family]});
    if(verb==='version')return cli({version:s.versions.core});
    if(verb==='check-update')return cli(s.versions.core===s.offers.core?{message:'Current'}:[{update_type:'upgrade',version:s.offers.core}]);
    assert.equal(verb,'update');assert.equal(a.confirm_write,true);assert.equal(a.detach,true);
    if(!a.approval_id) {
      const id=approval(++seq);s.requests.push({id,command:a.command});
      s.receipts.set(id,['approval_requested']);
      return out({code:'approval_required',data:{approval_id:id,expires:Math.floor(Date.now()/1000)+600,approval_url:s.site.canonical_url+'/wp-admin/admin.php?page=unlimited-wp-mcp-next&approval='+id}},true);
    }
    const receipt=s.receipts.get(a.approval_id);assert.equal(receipt.at(-1),'approved');assert.equal(s.requests.find(r=>r.id===a.approval_id).command,a.command);
    s.dispatches.push(a);receipt.push('consumed','queued');
    if(s.lose)throw Error('connection lost after queueing');
    return out({status:'queued',operation_id:a.approval_id});
  };
  return {a:sites.get(A.canonical_url),b:sites.get(B.canonical_url),reads:()=>reads};
}
async function create(env,sites=[A.canonical_url,B.canonical_url],steps=[{kind:'plugin_update'}]) {
  return payload(await rpc(env,'start_fleet_job',{sites,steps}));
}
async function confirm(env,id){return payload(await rpc(env,'start_fleet_job',{plan_id:id,confirm:true}));}
const approve=s=>s.receipts.get(s.requests.at(-1).id).push('approved');
function complete(s,family){s.receipts.get(s.requests.at(-1).id).push('started','completed');s.versions[family]=s.offers[family];}

test('fleet catalog, inventory and two-phase plan preserve exact targets and do not dispatch',async()=>{
  const env=await fixture(),m=mock();
  const inventory=payload(await rpc(env,'show_fleet_dashboard',{}));
  assert.equal(inventory.inventory.length,2);assert.equal(inventory.inventory[0].updates.length,3);
  const p=await create(env,[A.canonical_url],[{kind:'plugin_update',targets:['demo-plugin']},{kind:'theme_update',exclude:['demo-theme']}]);
  assert.deepEqual(p.updates.map(x=>[x.site_url,x.slug,x.from,x.to]),[[A.canonical_url,'demo-plugin','1.0','2.0']]);
  assert.equal(m.a.requests.length,0);
  assert.ok((await rpc(env,'start_fleet_job',{plan_id:p.plan_id,confirm:true},'other')).error);
  assert.ok((await rpc(env,'start_fleet_job',{plan_id:p.plan_id,confirm:true,sites:[B.canonical_url]})).error);
  assert.equal((await confirm(env,p.plan_id)).status,'working');
  assert.equal((await confirm(env,p.plan_id)).status,'working');
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_locks').get().n,1);
  const p2=await create(env,[A.canonical_url]);
  assert.match((await rpc(env,'start_fleet_job',{plan_id:p2.plan_id,confirm:true})).error.message,/active fleet job/);
  assert.ok((await rpc(env,'start_fleet_job',{sites:[A.canonical_url],steps:[{kind:'command_list',commands:['post delete 1']}]})).error);
});
test('fleet planning rechecks site access after token refresh before reading offers',async()=>{
  const env=await fixture(),calls=[];
  env.DB.sql.prepare('UPDATE oauth_connections SET expires_at=0 WHERE user_id=? AND site_id=?').run(user,A.site_id);
  globalThis.fetch=async url=>{
    calls.push(String(url));
    env.DB.sql.prepare('UPDATE sites SET enabled=0 WHERE user_id=? AND site_id=?').run(user,A.site_id);
    return Response.json({access_token:'refreshed',refresh_token:'rotated',expires_in:3600});
  };
  const result=await rpc(env,'start_fleet_job',{sites:[A.canonical_url,B.canonical_url],steps:[{kind:'core_update'}]});
  assert.equal(result.error.message,'This site is disabled.');
  assert.equal(calls.length,1);
  assert.ok(calls[0].startsWith(A.canonical_url+'/')&&calls[0].endsWith('/oauth/token'));
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_jobs').get().n,0);
});
test('background tick requests exact per-site approvals, halts failure only on that site, verifies installed versions',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url,B.canonical_url],[{kind:'plugin_update'},{kind:'theme_update'},{kind:'core_update'}]);await confirm(env,p.plan_id);
  await tick(env);
  let job=payload(await status(env,p.plan_id));
  assert.equal(job.status,'input_required');assert.equal(m.a.requests.length,1);assert.equal(m.b.requests.length,1);
  assert.match(job.steps[0].approval_url,/wp-admin\/admin.php\?page=unlimited-wp-mcp-next/);
  assert.equal(job.steps[0].op_id,m.a.requests[0].id);
  assert.ok(!JSON.stringify(env.DB.sql.prepare('SELECT * FROM fleet_steps').all()).includes(m.a.requests[0].id));
  const id=m.a.requests[0].id;
  assert.equal(payload(await status(env,id)).status,'pending');
  assert.ok((await status(env,id,'foreign')).error);
  assert.equal(payload(await rpc(env,'show_approval_panel',{op_id:id})).status,'pending');
  approve(m.a);m.b.receipts.get(m.b.requests[0].id).push('declined');
  assert.equal(payload(await status(env,id)).status,'approved');assert.equal(m.a.dispatches.length,0);
  await tick(env);assert.equal(m.a.dispatches.length,1);assert.equal(m.b.dispatches.length,0);
  complete(m.a,'plugin');await tick(env);await tick(env);
  assert.equal(m.a.requests.length,2);assert.equal(m.b.requests.length,1);approve(m.a);await tick(env);
  complete(m.a,'theme');await tick(env);await tick(env);
  assert.equal(m.a.requests.at(-1).command,'core update --version=7.2');approve(m.a);await tick(env);
  complete(m.a,'core');await tick(env);
  job=payload(await status(env,p.plan_id));
  assert.equal(job.status,'failed');assert.deepEqual(job.steps.map(s=>s.status),['completed','completed','completed','failed','skipped','skipped']);
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_locks').get().n,0);
});
test('transport loss after queueing recovers from the receipt without submitting again',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);
  await tick(env);approve(m.a);m.a.lose=true;
  await tick(env);await tick(env);
  assert.equal(m.a.dispatches.length,1);assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'receipt_wait');
  complete(m.a,'plugin');await tick(env);await tick(env);
  assert.equal(payload(await status(env,p.plan_id)).status,'completed');assert.equal(m.a.dispatches.length,1);
});
test('changed offer and changed grant cannot be forwarded after review',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);await tick(env);
  approve(m.a);m.a.offers.plugin='3.0';await tick(env);
  assert.equal(m.a.dispatches.length,0);assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'uncertain');
  const p2=await create(env,[B.canonical_url]);
  await saveTokens(env,user,B,'client-b',{access_token:'new',refresh_token:'new',expires_in:3600});
  assert.match((await rpc(env,'start_fleet_job',{plan_id:p2.plan_id,confirm:true})).error.message,/connection changed/i);
});
test('uncertain dispatch is never replayed; owner browser can record manual review only',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);await tick(env);
  approve(m.a);await tick(env);m.a.badReceipt=true;
  env.DB.sql.exec("UPDATE fleet_steps SET dispatched_at=1 WHERE status='receipt_wait'");
  await tick(env);assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'uncertain');assert.equal(m.a.dispatches.length,1);
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_locks').get().n,1);
  const action=(who,header)=>gateway.fetch(new Request(origin+'/fleet/reconcile',{method:'POST',headers:{'oai-authenticated-user-id':who,origin:header},body:new URLSearchParams({job_id:p.plan_id,ordinal:'0',reviewed:'on'})}),env);
  assert.equal((await action('foreign',origin)).status,400);assert.equal((await action(user,'https://other.example.com')).status,400);
  assert.equal((await action(user,origin)).status,303);
  assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'reviewed');
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_locks').get().n,0);assert.equal(m.a.dispatches.length,1);
});
test('polling one completed operation twice preserves its scoped receipt without dispatch',async()=>{
  const env=await fixture(),id=approval(42);
  const receipt=[{status:'started',created:1700000001},{status:'completed',created:1700000008}];
  // Seed only the spent scope. No approval request or worker runs in this test.
  env.DB.sql.prepare(`INSERT INTO approval_scopes
    (approval_hash,user_id,site_id,canonical_url,tool_name,arguments_hash,credential_id,created_at,expires_at,used)
    SELECT ?,user_id,site_id,canonical_url,'cli_run',?,credential_id,1700000000000,1700000600000,1
    FROM oauth_connections WHERE user_id=? AND site_id=?`).run(await hash(id),await hash('fixture'),user,A.site_id);
  const calls=[];
  globalThis.fetch=async(url,init)=>{
    const request=JSON.parse(init.body);
    calls.push(request.params);
    assert.equal(new URL(url).origin,A.canonical_url);
    assert.equal(init.headers.authorization,'Bearer access-'+A.alias);
    const rows=receipt.map(event=>({...event,op_id:id,operation:'cli_run'}));
    return Response.json({jsonrpc:'2.0',id:request.id,result:{content:[{type:'text',text:JSON.stringify(rows)}]}});
  };
  const expected={op_id:id,site_url:A.canonical_url,tool:'cli_run',status:'executed',execution_status:'completed',receipt};
  assert.deepEqual(payload(await status(env,id)),expected);
  assert.deepEqual(payload(await status(env,id)),expected);
  const read={name:'operation_receipt',arguments:{operation_id:id}};
  assert.deepEqual(calls,[read,read]);
});

test('receipt poll rejects mismatched IDs and expired approval never authorizes dispatch',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);await tick(env);
  const id=m.a.requests[0].id;m.a.badReceipt=true;
  assert.equal(payload(await status(env,id)).status,'uncertain');
  m.a.badReceipt=false;env.DB.sql.exec('UPDATE approval_scopes SET expires_at=1');
  assert.equal(payload(await status(env,id)).status,'expired');await tick(env);
  assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'failed');
  assert.equal(m.a.dispatches.length,0);
});
test('single-site failure skips remaining steps and releases its lock in the same tick',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url],[{kind:'plugin_update'},{kind:'theme_update'}]);await confirm(env,p.plan_id);await tick(env);
  m.a.receipts.get(m.a.requests[0].id).push('declined');await tick(env);
  assert.deepEqual(payload(await status(env,p.plan_id)).steps.map(s=>s.status),['failed','skipped']);
  assert.equal(env.DB.sql.prepare('SELECT count(*) n FROM fleet_locks').get().n,0);
  const next=await create(env,[A.canonical_url]);assert.equal((await confirm(env,next.plan_id)).status,'working');
});
test('concurrent scheduler ticks cannot request or dispatch an update twice',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);
  await Promise.all([tick(env),tick(env)]);
  assert.equal(m.a.requests.length,1);approve(m.a);
  await Promise.all([tick(env),tick(env)]);
  assert.equal(m.a.dispatches.length,1);complete(m.a,'plugin');
  await Promise.all([tick(env),tick(env)]);
  assert.equal(payload(await status(env,p.plan_id)).status,'completed');
});
test('a crashed dispatch resumes by receipt only; a completed receipt without target version is not success',async()=>{
  const env=await fixture(),m=mock(),p=await create(env,[A.canonical_url]);await confirm(env,p.plan_id);await tick(env);
  approve(m.a);await tick(env);assert.equal(m.a.dispatches.length,1);
  env.DB.sql.exec("UPDATE fleet_steps SET status='dispatching',updated_at=1 WHERE status='receipt_wait'");
  m.a.receipts.get(m.a.requests[0].id).push('started','completed'); // No actual version change.
  await tick(env);assert.equal(payload(await status(env,p.plan_id)).steps[0].status,'uncertain');
  await tick(env);assert.equal(m.a.dispatches.length,1);
});
