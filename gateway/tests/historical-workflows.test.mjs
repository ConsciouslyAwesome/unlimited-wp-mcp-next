import assert from 'node:assert/strict';
import {test,afterEach} from 'node:test';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import gateway from '../src/index.js';
import {seed,DEFAULT_SITES} from './registry-fixtures.mjs';
import {saveTokens} from '../src/store.js';
const originalFetch=globalThis.fetch,[A,B]=DEFAULT_SITES,user='owner';
afterEach(()=>{globalThis.fetch=originalFetch;});
async function fixture(){
 const sql=new DatabaseSync(':memory:');
 for(const f of ['0000_multisite.sql','0001_interface_compat.sql','0002_connection_observations.sql','0004_fleet_jobs.sql','0005_saved_skills.sql','0006_upload_sessions.sql'])sql.exec(readFileSync(new URL('../drizzle/'+f,import.meta.url),'utf8'));
 const DB={sql,prepare(q){return{bind(...args){return{async first(){return sql.prepare(q).get(...args)||null;},async all(){return{results:sql.prepare(q).all(...args)};},async run(){return{meta:{changes:Number(sql.prepare(q).run(...args).changes)}};}};}};},async batch(stmts){sql.exec('BEGIN');try{const out=[];for(const s of stmts)out.push(await s.run());sql.exec('COMMIT');return out;}catch(e){sql.exec('ROLLBACK');throw e;}}};
 const env={DB,OAUTH_ENCRYPTION_KEY:Buffer.alloc(32,22).toString('base64')};
 for(const who of [user,'other']){await seed(env,who);for(const s of [A,B])await saveTokens(env,who,s,'test-client',{access_token:'test-access',refresh_token:'test-refresh',expires_in:3600});}
 return env;
}
async function rpc(env,name,args,who=user){
 const r=await gateway.fetch(new Request('https://gateway.example.com/mcp',{method:'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':who},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})}),env);
 return r.json();
}
const value=r=>JSON.parse(r.result.content[0].text);
const testSkill={name:'weekly-post',description:'Weekly newsletter routine',body:'Confirmed workflow instructions',resources:{'references/template.md':'Example template'}};
test('saved skill is owner scoped, encrypted and available across registered sites',async()=>{
 const e=await fixture();
 assert.equal(value(await rpc(e,'save_skill',testSkill)).status,'saved');
 const stored=e.DB.sql.prepare('SELECT * FROM saved_skills').get();
 assert.ok(!stored.payload_ciphertext.includes(testSkill.body));
 assert.ok(!stored.payload_ciphertext.includes('Example template'));
 assert.equal(value(await rpc(e,'load_skill',{site_url:A.canonical_url,name:testSkill.name})).guidance,testSkill.body);
 assert.equal(value(await rpc(e,'load_skill',{site_url:B.canonical_url,name:testSkill.name,resource:'references/template.md'})).guidance,'Example template');
 assert.ok((await rpc(e,'load_skill',{site_url:A.canonical_url,name:testSkill.name},'other')).error);
 assert.equal(value(await rpc(e,'load_skill',{site_url:B.canonical_url,query:'newsletter'})).name,testSkill.name);
 assert.equal(value(await rpc(e,'load_skill',{site_url:A.canonical_url})).skills.length,5);
});
test('saved skills support owner-only updates, resource preservation, delete and reserved names',async()=>{
 const e=await fixture();await rpc(e,'save_skill',testSkill);
 assert.equal(value(await rpc(e,'save_skill',{name:testSkill.name,description:'New summary',body:'New instructions'})).status,'saved');
 assert.equal(value(await rpc(e,'load_skill',{site_url:A.canonical_url,name:testSkill.name,resource:'references/template.md'})).guidance,'Example template');
 assert.equal(value(await rpc(e,'save_skill',{name:testSkill.name,delete:true},'other')).status,'not_found');
 assert.ok((await rpc(e,'save_skill',{...testSkill,name:'cli'})).error);
 assert.ok((await rpc(e,'save_skill',{...testSkill,resources:{'../exfil':'invalid'}})).error);
 assert.equal(value(await rpc(e,'save_skill',{name:testSkill.name,delete:true})).status,'deleted');
 assert.equal(value(await rpc(e,'load_skill',{site_url:A.canonical_url})).skills.length,4);
});
function psi(url){
 return new Response(JSON.stringify({lighthouseResult:{finalUrl:url,categories:{performance:{score:.72,auditRefs:[{id:'example'}]},seo:{score:.95,auditRefs:[]}},audits:{example:{id:'example',title:'Fix',description:'Action',score:.5,displayValue:'42 ms'}}},loadingExperience:{metrics:{LARGEST_CONTENTFUL_PAINT_MS:{percentile:2000,category:'FAST'}}}}));
}
test('audit uses only independent provider, explicit categories and no WordPress bearer token',async()=>{
 const e=await fixture();e.PAGESPEED_API_KEY='test-provider-key';
 globalThis.fetch=async(url,opts)=>{
   assert.equal(url.origin,'https://www.googleapis.com');assert.equal(url.searchParams.get('url'),A.canonical_url+'/page');assert.deepEqual(url.searchParams.getAll('category'),['performance','seo']);assert.equal(opts.headers['X-Goog-Api-Key'],'test-provider-key');assert.ok(!opts.headers.authorization);assert.equal(opts.redirect,'manual');
   return psi(A.canonical_url+'/page');
 };
 const result=value(await rpc(e,'audit_page',{site_url:A.canonical_url,page_url:A.canonical_url+'/page',categories:['performance','seo']}));
 assert.equal(result.results[0].score,72);assert.equal(result.results[1].score,95);assert.equal(result.results[0].findings[0].id,'example');assert.equal(result.field_metrics.LARGEST_CONTENTFUL_PAINT_MS.percentile,2000);
});
test('audit refuses foreign URL, query credentials, bad categories, redirects and provider failures',async()=>{
 const e=await fixture();let calls=0;globalThis.fetch=async()=>{calls++;return psi('https://different.example.com/');};
 for(const args of [{site_url:A.canonical_url,page_url:B.canonical_url},{site_url:A.canonical_url,page_url:A.canonical_url+'/?secret=1'},{site_url:A.canonical_url,categories:['unsupported']}])assert.ok((await rpc(e,'audit_page',args)).error);
 assert.equal(calls,0);assert.ok((await rpc(e,'audit_page',{site_url:A.canonical_url})).error);
 globalThis.fetch=async()=>new Response('',{status:429});assert.match((await rpc(e,'audit_page',{site_url:A.canonical_url})).error.message,/unavailable/);
});
const uploadId='a'.repeat(48);
function nativeResponse(q,p){return new Response(JSON.stringify({jsonrpc:'2.0',id:q.id,result:{content:[{type:'text',text:JSON.stringify(p)}],isError:false}}));}
test('upload session is site/grant scoped, browser-local and returns existing attachment IDs without reupload',async()=>{
 const e=await fixture();let calls=0;
 globalThis.fetch=async(url,opts)=>{
  calls++;assert.equal(new URL(url).origin,A.canonical_url);
  const q=JSON.parse(opts.body);
  if(q.params.name==='request_local_upload')return nativeResponse(q,{upload_id:uploadId,status:'waiting',upload_url:A.canonical_url+'/wp-admin/admin-post.php?action=uwnext_upload_session&upload_id='+uploadId,expires_at:Math.floor(Date.now()/1000)+1800});
  assert.equal(q.params.name,'check_local_upload');assert.equal(q.params.arguments.upload_id,uploadId);
  return nativeResponse(q,{upload_id:uploadId,status:'ready',files:[{filename:'image.png',attachment_id:123,url:A.canonical_url+'/wp-content/uploads/image.png',status:'uploaded'}]});
 };
 assert.ok((await rpc(e,'request_upload',{})).error);
 const requested=value(await rpc(e,'request_upload',{site_url:A.canonical_url}));
 assert.equal(requested.upload_id,uploadId);assert.equal(requested.site_url,A.canonical_url);
 assert.ok(!JSON.stringify(e.DB.sql.prepare('SELECT * FROM upload_sessions').get()).includes(uploadId));
 assert.ok((await rpc(e,'check_upload',{upload_id:uploadId},'other')).error);assert.equal(calls,1);
 const result=value(await rpc(e,'check_upload',{upload_id:uploadId}));
 assert.equal(result.files[0].attachment_id,123);assert.match(result.message,/already in the media library/);
 await saveTokens(e,user,A,'replacement-client',{access_token:'new-access',refresh_token:'new-refresh',expires_in:3600});
 assert.ok((await rpc(e,'check_upload',{upload_id:uploadId})).error);assert.equal(calls,2);
});
test('upload browser link is validated before storing a session; foreign link is refused',async()=>{
 const e=await fixture();globalThis.fetch=async(url,opts)=>nativeResponse(JSON.parse(opts.body),{upload_id:uploadId,status:'waiting',upload_url:B.canonical_url+'/wp-admin/admin-post.php?action=uwnext_upload_session&upload_id='+uploadId,expires_at:Math.floor(Date.now()/1000)+1800});
 assert.ok((await rpc(e,'request_upload',{site_url:A.canonical_url})).error);
 assert.equal(e.DB.sql.prepare('SELECT count(*) n FROM upload_sessions').get().n,0);
});
