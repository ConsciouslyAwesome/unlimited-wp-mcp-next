import { Denied, canonicalURL, hash, open, seal } from './security.js';
import { all, first, run, stmt, resolve, connection, recheckConnection, credentialScope } from './store.js';
import { approvalStatus, approvalLink, receiptPayload } from './approval-status.js';

const idPattern=/^fj_[a-f0-9-]{36}$/;
const slugPattern=/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/;
const versionPattern=/^[a-zA-Z0-9][a-zA-Z0-9._+-]{0,79}$/;
const kinds=['plugin_update','theme_update','core_update'];
const terminal=['completed','failed','skipped','reviewed'];
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const fields=(x,allowed)=>{if(!object(x)||Object.keys(x).some(k=>!allowed.includes(k)))throw new Denied('Unsupported fleet argument.');};
const validVersion=x=>typeof x==='string'&&versionPattern.test(x);
const validSlug=x=>typeof x==='string'&&slugPattern.test(x)&&!['.','..'].includes(x);
const schema=(name,description,properties,required,read)=>({name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:read,destructiveHint:!read}});
export const fleetCatalog=()=>[
  schema('show_fleet_dashboard','Survey plugin, theme and core updates for connected sites, or inspect a fleet job by job_id. The browser status URL works without inline panels.',{job_id:{type:'string'}},[],true),
  schema('start_fleet_job','Plan selected plugin, theme and core updates across registered sites. First supply sites and steps; then confirm the returned plan_id after user agreement. Every update retains its exact WordPress browser approval and native detached execution; inspect status instead of replaying.',{
    sites:{type:'array',items:{type:'string'},minItems:1,maxItems:20},
    steps:{type:'array',items:{type:'object',properties:{kind:{type:'string',enum:kinds},sites:{type:'array',items:{type:'string'}},targets:{anyOf:[{type:'string',enum:['available']},{type:'array',items:{type:'string'}}]},exclude:{type:'array',items:{type:'string'}}},required:['kind'],additionalProperties:false},minItems:1,maxItems:3},
    plan_id:{type:'string'},confirm:{type:'boolean'}},[],false),
  schema('check_approval_status','Read the scoped approval/receipt outcome or fleet-job status by op_id. Never executes or retries an operation.',{op_id:{type:'string'}},['op_id'],true),
  schema('show_approval_panel','Return the verified WordPress browser approval link and status; no inline panel or automatic approval required.',{op_id:{type:'string'}},['op_id'],true),
];

async function getTarget(env,user,url,planning=false) {
  const site=await first(env,'SELECT * FROM sites WHERE user_id=? AND canonical_url=?',user,canonicalURL(url));
  if(!site)throw new Denied('Use an explicitly registered site URL.');
  const c=await recheckConnection(env,user,site,planning);
  return {site_id:site.site_id,site_url:site.canonical_url,credential_id:c.credential_id};
}
async function verifyTarget(env,user,target) {
  const site=await resolve(env,user,target.site_id),c=await connection(env,user,site);
  if(site.canonical_url!==target.site_url||c.credential_id!==target.credential_id)
    throw new Denied('The selected site connection changed. No operation forwarded.');
}
async function cli(invoke,user,target,command) {
  const value=receiptPayload(await invoke(user,'cli_run',{site:target.site_id,command,confirm_write:false},target.credential_id));
  if(value?.exit_code!==0||typeof value.stdout!=='string'||value.stdout.length>262144)throw new Denied('Native update check failed.');
  try { return JSON.parse(value.stdout); } catch { throw new Denied('Native update check returned an invalid result.'); }
}
async function available(invoke,user,target,kind) {
  if(kind==='core_update') {
    const current=await cli(invoke,user,target,'core version'),offers=await cli(invoke,user,target,'core check-update');
    if(!validVersion(current?.version))throw new Denied('Core version unavailable.');
    if(!Array.isArray(offers)) {
      if(typeof offers?.message==='string')return [];
      throw new Denied('Core update availability unclear.');
    }
    const offer=offers.find(x=>x.update_type==='upgrade'&&validVersion(x.version)&&x.version!==current.version);
    if(!offer) { if(offers.length)throw new Denied('No unambiguous supported core update offer.');return []; }
    return [{kind,slug:'core',from:current.version,to:offer.version}];
  }
  const family=kind.split('_')[0],out=await cli(invoke,user,target,family+' update --all --dry-run');
  if(out?.dry_run!==true||!Array.isArray(out.updates_available))throw new Denied('Native dry-run result unavailable.');
  return out.updates_available.map(x=>{
    if(!validSlug(x.slug)||!validVersion(x.current_version)||!validVersion(x.new_version))throw new Denied('Invalid native update offer.');
    return {kind,slug:x.slug,from:x.current_version,to:x.new_version};
  });
}
function selectSteps(input) {
  fields(input,['sites','steps','confirm']);
  if(input.confirm!==undefined&&input.confirm!==false)throw new Denied('Review a plan first.');
  if(!Array.isArray(input.sites)||!input.sites.length||input.sites.length>20||!Array.isArray(input.steps)||!input.steps.length||input.steps.length>3)
    throw new Denied('Select 1–20 registered sites and 1–3 update kinds.');
  const urls=input.sites.map(canonicalURL);
  if(new Set(urls).size!==urls.length)throw new Denied('Duplicate site.');
  const seen=new Set();
  const steps=input.steps.map(step=>{
    fields(step,['kind','sites','targets','exclude']);
    if(!kinds.includes(step.kind)||seen.has(step.kind))throw new Denied('Select each supported update kind at most once.');
    seen.add(step.kind);
    const selected=step.sites===undefined?urls:step.sites;
    if(!Array.isArray(selected)||!selected.length||selected.length>urls.length||selected.some(u=>!urls.includes(canonicalURL(u))))throw new Denied('Step site not selected.');
    const targets=step.targets??'available',exclude=step.exclude??[];
    if((targets!=='available'&&(!Array.isArray(targets)||!targets.length||targets.length>250||targets.some(x=>!validSlug(x))))||
      !Array.isArray(exclude)||exclude.length>250||exclude.some(x=>!validSlug(x))||(targets!=='available'&&exclude.length)||
      (step.kind==='core_update'&&(targets!=='available'||exclude.length)))throw new Denied('Invalid update selection.');
    return {kind:step.kind,sites:selected.map(canonicalURL),targets,exclude};
  });
  return {urls,steps};
}
async function plan(env,user,input,invoke) {
  const {urls,steps}=selectSteps(input),targets=[],updates=[];
  for(const url of urls) {
    const target=await getTarget(env,user,url,true); targets.push(target);
    for(const step of steps.filter(s=>s.sites.includes(url))) {
      const offers=await available(invoke,user,target,step.kind);
      if(Array.isArray(step.targets)&&step.targets.some(slug=>!offers.some(x=>x.slug===slug)))throw new Denied('A requested update is no longer offered; refresh the plan.');
      for(const offer of offers.filter(x=>(step.targets==='available'||step.targets.includes(x.slug))&&!step.exclude.includes(x.slug))) {
        if(updates.some(x=>x.site_id===target.site_id&&x.kind===offer.kind&&x.slug===offer.slug))
          throw new Denied('Ambiguous update target.');
        updates.push({...offer,site_id:target.site_id,site_url:url});
      }
    }
  }
  if(updates.length>250)throw new Denied('Split this job into smaller plans (maximum 250 updates).');
  const job_id='fj_'+crypto.randomUUID(),now=Date.now();
  const snapshot={targets,updates};
  await env.DB.batch([
    stmt(env,'INSERT INTO fleet_jobs(job_id,user_id,plan_json,created_at,status) VALUES(?,?,?,?,?)',job_id,user,JSON.stringify(snapshot),now,'planned'),
    ...updates.map((x,i)=>stmt(env,'INSERT INTO fleet_steps(job_id,ordinal,site_id,status,updated_at) VALUES(?,?,?,?,?)',job_id,i,x.site_id,'planned',now))
  ]);
  return {plan_id:job_id,status:'planned',updates,estimated_steps:updates.length,confirmation_required:true,expires_at:now+600000,
    message:'Review the exact sites and versions. Confirm this plan only after user agreement. Updates also require their native WordPress browser approvals.'};
}
async function currentJob(env,user,id) {
  if(typeof id!=='string'||!idPattern.test(id))throw new Denied('Unknown fleet job.');
  const job=await first(env,'SELECT * FROM fleet_jobs WHERE job_id=? AND user_id=?',id,user);
  if(!job)throw new Denied('Unknown fleet job.');
  return job;
}
const scopeFor=(user,target,job,ordinal)=>({...credentialScope(user,{site_id:target.site_id,canonical_url:target.site_url},target.credential_id),job_id:job,ordinal});
async function approvalId(env,user,target,step) {
  return (await open(env,step.approval_ciphertext,step.approval_iv,scopeFor(user,target,step.job_id,step.ordinal))).approval_id;
}
export async function fleetStatus(env,user,id,origin) {
  const job=await currentJob(env,user,id),snapshot=JSON.parse(job.plan_json);
  const rows=await all(env,'SELECT * FROM fleet_steps WHERE job_id=? ORDER BY ordinal',id);
  const steps=[];
  for(const row of rows) {
    const update=snapshot.updates[row.ordinal],target=snapshot.targets.find(t=>t.site_id===row.site_id);
    let approval_url,op_id;
    if(row.approval_ciphertext) {
      try {await verifyTarget(env,user,target);op_id=await approvalId(env,user,target,row);if(row.status==='approval_wait')approval_url=approvalLink({canonical_url:target.site_url},op_id);}catch{}
    }
    steps.push({...update,ordinal:row.ordinal,status:row.status,detail:row.detail,updated_at:row.updated_at,...(op_id?{op_id}:{}),...(approval_url?{approval_url}:{})});
  }
  return {job_id:id,status:job.status,status_url:origin+'/fleet/status?job_id='+id,steps};
}
export async function startFleet(env,user,input,origin,invoke) {
  if(input?.confirm!==true)return plan(env,user,input,invoke);
  fields(input,['plan_id','confirm']);
  const job=await currentJob(env,user,input.plan_id),snapshot=JSON.parse(job.plan_json);
  if(job.status!=='planned')return fleetStatus(env,user,job.job_id,origin);
  if(job.created_at+600000<=Date.now())throw new Denied('Fleet plan expired; create a fresh plan.');
  for(const target of snapshot.targets)await verifyTarget(env,user,target);
  const siteIds=[...new Set(snapshot.updates.map(x=>x.site_id))],now=Date.now();
  try {
    await env.DB.batch([
      ...siteIds.map(site=>stmt(env,"INSERT INTO fleet_locks(user_id,site_id,job_id) SELECT ?,?,? WHERE EXISTS (SELECT 1 FROM fleet_jobs WHERE job_id=? AND user_id=? AND status='planned')",user,site,job.job_id,job.job_id,user)),
      stmt(env,"UPDATE fleet_jobs SET status=?,confirmed_at=? WHERE job_id=? AND user_id=? AND status='planned'",siteIds.length?'working':'completed',now,job.job_id,user),
      stmt(env,"UPDATE fleet_steps SET status='queued',updated_at=? WHERE job_id=? AND status='planned'",now,job.job_id)
    ]);
  } catch {
    if((await currentJob(env,user,job.job_id)).status!=='planned')return fleetStatus(env,user,job.job_id,origin);
    throw new Denied('A selected site already has an active fleet job. Inspect its status before starting another.');
  }
  return fleetStatus(env,user,job.job_id,origin);
}
export async function fleetDashboard(env,user,input,origin,invoke) {
  fields(input,['job_id']);
  if(input.job_id!==undefined)return fleetStatus(env,user,input.job_id,origin);
  const sites=await all(env,'SELECT s.canonical_url FROM sites s JOIN oauth_connections c ON c.user_id=s.user_id AND c.site_id=s.site_id AND c.canonical_url=s.canonical_url WHERE s.user_id=? AND s.enabled=1 ORDER BY s.canonical_url',user);
  const inventory=[];
  for(const site of sites.slice(0,20)) {
    try {
      const target=await getTarget(env,user,site.canonical_url),updates=[];
      for(const kind of kinds)updates.push(...await available(invoke,user,target,kind));
      inventory.push({site_url:site.canonical_url,updates});
    } catch {inventory.push({site_url:site.canonical_url,status:'unavailable'});}
  }
  const jobs=await all(env,"SELECT job_id,status FROM fleet_jobs WHERE user_id=? AND status IN ('working','input_required') ORDER BY created_at",user);
  return {inventory,truncated:sites.length>20,jobs:jobs.map(j=>({...j,status_url:origin+'/fleet/status?job_id='+j.job_id}))};
}
const updateCommand=x=>x.kind==='core_update'?'core update --version='+x.to:x.kind.split('_')[0]+' update '+x.slug+' --expect-version='+x.to;
async function checkOffer(invoke,user,target,x) {
  const offers=await available(invoke,user,target,x.kind);
  if(!offers.some(y=>y.slug===x.slug&&y.from===x.from&&y.to===x.to))
    throw new Denied('Update offer changed; create a new plan.');
}
async function verifyVersion(invoke,user,target,x) {
  if(x.kind==='core_update')return (await cli(invoke,user,target,'core version'))?.version===x.to;
  const family=x.kind.split('_')[0],installed=await cli(invoke,user,target,family+' status '+x.slug);
  return installed?.version===x.to;
}
async function mark(env,row,status,detail) {
  await run(env,'UPDATE fleet_steps SET status=?,detail=?,updated_at=? WHERE job_id=? AND ordinal=? AND status=?',status,detail,Date.now(),row.job_id,row.ordinal,row.status);
}
async function settle(env,job) {
  const rows=await all(env,'SELECT * FROM fleet_steps WHERE job_id=? ORDER BY ordinal',job.job_id);
  for(const site of new Set(rows.map(r=>r.site_id))) {
    const local=rows.filter(r=>r.site_id===site);
    if(local.some(r=>['failed','uncertain','reviewed'].includes(r.status)))
      await run(env,"UPDATE fleet_steps SET status='skipped',detail='Prior step halted this site',updated_at=? WHERE job_id=? AND site_id=? AND status='queued'",Date.now(),job.job_id,site);
    // Uncertain steps deliberately retain the site lock until reconciled.
    // A failed site may have just had its remaining queued steps skipped.
    const remaining=await first(env,"SELECT count(*) AS n FROM fleet_steps WHERE job_id=? AND site_id=? AND status NOT IN ('completed','failed','skipped','reviewed')",job.job_id,site);
    if(remaining.n===0)
      await run(env,'DELETE FROM fleet_locks WHERE job_id=? AND user_id=? AND site_id=?',job.job_id,job.user_id,site);
  }
  const states=(await all(env,'SELECT status FROM fleet_steps WHERE job_id=?',job.job_id)).map(r=>r.status);
  const status=states.every(s=>terminal.includes(s))?(states.every(s=>s==='completed')?'completed':'failed'):
    states.some(s=>['approval_wait','uncertain'].includes(s))?'input_required':'working';
  await run(env,'UPDATE fleet_jobs SET status=?,last_tick_at=? WHERE job_id=? AND user_id=?',status,Date.now(),job.job_id,job.user_id);
}
async function advance(env,job,row,invoke) {
  const snapshot=JSON.parse(job.plan_json),x=snapshot.updates[row.ordinal],target=snapshot.targets.find(t=>t.site_id===row.site_id),user=job.user_id;
  const old=row.status,claim='running_'+old;
  const won=await run(env,'UPDATE fleet_steps SET status=?,updated_at=? WHERE job_id=? AND ordinal=? AND status=?',claim,Date.now(),row.job_id,row.ordinal,old);
  if(won.meta?.changes!==1)return;
  row={...row,status:claim};
  try {
    await verifyTarget(env,user,target);
    const args={site:target.site_id,command:updateCommand(x),confirm_write:true,detach:true};
    if(old==='queued') {
      await checkOffer(invoke,user,target,x);
      // Detached native calls always require an exact approval, even with bypass enabled.
      const result=await invoke(user,'cli_run',args,target.credential_id);
      const p=result.body?.error?.data??(result.body?.result?.content?.length===1?JSON.parse(result.body.result.content[0].text)?.data:null);
      if(!result.identity_matched||!p?.approval_id||!p.approval_scope)throw new Denied('No verified native approval; nothing may be replayed.');
      const encrypted=await seal(env,{approval_id:p.approval_id},scopeFor(user,target,row.job_id,row.ordinal));
      await run(env,"UPDATE fleet_steps SET status='approval_wait',approval_ciphertext=?,approval_iv=?,updated_at=? WHERE job_id=? AND ordinal=? AND status=?",encrypted.ciphertext,encrypted.iv,Date.now(),row.job_id,row.ordinal,claim);
      return;
    }
    const id=await approvalId(env,user,target,row),observed=await approvalStatus(env,user,id,invoke);
    if(old==='approval_wait') {
      if(observed.status==='pending'){await mark(env,row,'approval_wait','Awaiting browser approval');return;}
      if(observed.status==='uncertain') {
        // Receipt reads may be retried, but never the operation itself.
        const scope=await first(env,'SELECT expires_at,used FROM approval_scopes WHERE user_id=? AND site_id=? AND approval_hash=?',user,target.site_id,await hash(id));
        if(scope&&!scope.used&&scope.expires_at>Date.now()){await mark(env,row,'approval_wait','Approval receipt temporarily unavailable');return;}
      }
      if(observed.status==='approved') {
        await checkOffer(invoke,user,target,x);
        // Durable dispatch marker precedes the only attempt; never replay after a crash.
        const dispatched=await run(env,"UPDATE fleet_steps SET status='dispatching',updated_at=?,dispatched_at=? WHERE job_id=? AND ordinal=? AND status=?",Date.now(),Date.now(),row.job_id,row.ordinal,claim);
        if(dispatched.meta?.changes!==1)return;
        row.status='dispatching';
        try {
          const result=receiptPayload(await invoke(user,'cli_run',{...args,approval_id:id},target.credential_id));
          if(result?.status!=='queued'||result.operation_id!==id)throw new Denied('Queue receipt uncertain.');
          await mark(env,row,'receipt_wait','Native job queued');
        } catch {await mark(env,row,'receipt_wait','Dispatch outcome uncertain; check receipt, never retry');}
        return;
      }
      if(observed.status==='executing'){await mark(env,row,'receipt_wait','Native job is already executing');return;}
    }
    if(observed.status==='executed') {
      const verified=await verifyVersion(invoke,user,target,x);
      await mark(env,row,verified?'completed':'uncertain',verified?(x.kind==='core_update'?'Core version verified; review native database-upgrade/checksum follow-up separately':'Native receipt and installed version verified'):'Native receipt completed; planned installed version not verified');
    } else if(['declined','expired','failed'].includes(observed.status)) {
      await mark(env,row,'failed','Native operation '+observed.status);
    } else if(observed.status==='executing'&&(!row.dispatched_at||Date.now()-row.dispatched_at<900000)){
      await mark(env,row,'receipt_wait','Awaiting native receipt');
    } else if(old==='receipt_wait'&&observed.status==='uncertain'&&row.dispatched_at&&Date.now()-row.dispatched_at<900000){
      await mark(env,row,'receipt_wait','Receipt not yet established; no replay');
    } else {
      await mark(env,row,'uncertain','Receipt does not establish outcome; no replay');
    }
  } catch {await mark(env,row,old==='queued'?'failed':'uncertain','Operation stopped; inspect receipt and site state');}
}
// Called by the existing Worker host scheduler, not by a public request.
export async function fleetTick(env,invoke,owner) {
  const now=Date.now();
  const scope=owner?" AND job_id IN (SELECT job_id FROM fleet_jobs WHERE user_id=?)":"";
  const args=owner?[owner]:[];
  // A terminated worker may have forwarded a mutation. Recover only from its receipt.
  await run(env,"UPDATE fleet_steps SET status='receipt_wait',detail='Interrupted dispatch; reconcile by receipt',updated_at=? WHERE status='dispatching' AND updated_at<?"+scope,now,now-300000,...args);
  await run(env,"UPDATE fleet_steps SET status='uncertain',detail='Interrupted worker; inspect site and receipt',updated_at=? WHERE status LIKE 'running_%' AND updated_at<?"+scope,now,now-300000,...args);
  const jobs=await all(env,"SELECT * FROM fleet_jobs WHERE status IN ('working','input_required')"+(owner?" AND user_id=?":"")+" ORDER BY last_tick_at,created_at LIMIT 5",...args);
  let budget=8;
  for(const job of jobs) {
    const rows=await all(env,'SELECT * FROM fleet_steps WHERE job_id=? ORDER BY ordinal',job.job_id);
    const seen=new Set(),ready=[];
    for(const row of rows) {
      if(terminal.includes(row.status)||seen.has(row.site_id))continue;
      seen.add(row.site_id);
      if(['queued','approval_wait','receipt_wait'].includes(row.status))ready.push(row);
    }
    // Oldest eligible site first; each tick has a bounded amount of network work.
    ready.sort((a,b)=>a.updated_at-b.updated_at||a.ordinal-b.ordinal);
    if(ready.length&&budget===0)continue;
    for(const row of ready.slice(0,budget)){await advance(env,job,row,invoke);budget--;}
    await settle(env,job);
  }
}

// Browser-only resolution of a halted uncertain step. It authorizes no WordPress
// operation and never describes an uncertain update as successful.
export async function acknowledgeFleet(env,user,id,ordinal) {
  const job=await currentJob(env,user,id);
  if(!Number.isSafeInteger(ordinal)||ordinal<0)throw new Denied('Invalid fleet step.');
  const changed=await run(env,"UPDATE fleet_steps SET status='reviewed',detail='Owner reviewed uncertain outcome; no operation replayed',updated_at=? WHERE job_id=? AND ordinal=? AND status='uncertain'",Date.now(),job.job_id,ordinal);
  if(changed.meta?.changes!==1)throw new Denied('This step is not awaiting reconciliation.');
  await settle(env,job);
}
