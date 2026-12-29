<?php
// This fixture loads local core, a distinct content directory and a separate DB.
$core=rtrim(str_replace('\\','/',$argv[1]),'/').'/';
$fixture=rtrim(str_replace('\\','/',$argv[2]),'/');
$_SERVER['HTTPS']='on'; $_SERVER['HTTP_HOST']='fixture.test'; $_SERVER['SERVER_NAME']='fixture.test';
$_SERVER['SERVER_PORT']='443'; $_SERVER['REQUEST_URI']='/'; $_SERVER['REQUEST_METHOD']='POST'; $_SERVER['REMOTE_ADDR']='127.0.0.1';
define('ABSPATH',$core); define('WP_CONTENT_DIR',$fixture.'/wp-content'); define('WP_CONTENT_URL','https://fixture.test/wp-content');
define('DB_DIR',$fixture.'/database/'); define('DB_NAME','next_fixture'); define('DB_USER','fixture'); define('DB_PASSWORD',''); define('DB_HOST','localhost');
foreach(array('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT') as $key) { define($key,hash('sha256','next-generation-local-fixture-'.$key)); }
$table_prefix='next_';
define('WP_HOME','https://fixture.test'); define('WP_SITEURL','https://fixture.test'); define('WP_ENVIRONMENT_TYPE','local');
define('WP_INSTALLING',true);
define('WP_DEBUG',true); define('WP_DEBUG_DISPLAY',false); define('WP_DEBUG_LOG',$fixture.'/debug.log');
define('DISABLE_WP_CRON',true); define('WP_HTTP_BLOCK_EXTERNAL',true); define('FS_METHOD','direct');
require ABSPATH.'wp-settings.php';
require_once ABSPATH.'wp-admin/includes/upgrade.php'; require_once ABSPATH.'wp-admin/includes/plugin.php';
if(!is_blog_installed()) { wp_install('Next Fixture','next_admin','fixture@example.invalid',false,'',bin2hex(random_bytes(24))); }
$network=0;
add_filter('pre_http_request',function($pre)use(&$network){if(false!==$pre){return $pre;}$network++;return new WP_Error('fixture_no_network','Fixture denies all outbound HTTP.');});
require WP_PLUGIN_DIR.'/unlimited-wp-mcp-next/unlimited-wp-mcp-next.php';
uwnext_activate();
foreach(array('UWNext_Approval_Bypass','UWNext_Self_Update','UWNext_Update_Source','UWNext_REST','UWNext_Elementor','UWNext_Beaver','UWNext_Breakdance','UWNext_Bricks','UWNext_Preview','UWNext_Live_Reload','UWNext_Fields','UWNext_Edit_Affordance','UWNext_Builder_Login') as $class) { $class::instance(); }
$admin=get_user_by('login','next_admin');wp_set_current_user($admin->ID);
uwnext_legacy_template_api();
wpvibe_field_register('post','legacy_fixture',array('type'=>'text','label'=>'Legacy fixture'));
$server=rest_get_server();
$passed=0;$failed=0;
function check($value,$label) { global $passed,$failed; if($value){$passed++;echo "PASS $label\n";}else{$failed++;echo "FAIL $label\n";} }
check(isset(UWNext_Fields::instance()->get_fields('post')['legacy_fixture']),'legacy authored themes retain field registration');
uwnext_legacy_template_api();
check(function_exists('uwmcp_setting_register')&&function_exists('wpvibe_field_group_register'),'legacy template APIs register without redeclaration');
$conn=UWNext_Auth::create_connection($admin->ID,'Local fixture');$token=UWNext_Auth::issue($conn,'manual',false)['access_token'];
function rpc($method,$params=array(),$credential=null,$headers=array()) {
    global $token;
    $request=new WP_REST_Request('POST','/'.UWNext_NS.'/mcp');
    $request->set_body(wp_json_encode(array('jsonrpc'=>'2.0','id'=>1,'method'=>$method,'params'=>(object)$params)));
    foreach(array_merge(array('content-type'=>'application/json','accept'=>'application/json, text/event-stream','authorization'=>'Bearer '.($credential??$token),'mcp-protocol-version'=>'2025-11-25'),$headers) as $k=>$v){$request->set_header($k,$v);}
    return rest_do_request($request);
}
function tool($name,$args=array(),$credential=null) { return rpc('tools/call',array('name'=>$name,'arguments'=>(object)$args),$credential)->get_data(); }
function data($response) { return json_decode($response['result']['content'][0]['text']??'null',true); }
check(isset($server->get_routes()['/'.UWNext_NS.'/mcp']),'own MCP endpoint registered');
foreach(array('/file/write','/cli/run-approved','/authorize','/builder-login') as $route) {
    check(!isset($server->get_routes()['/'.UWNext_NS.$route])&&!isset($server->get_routes()['/uwnext/v1'.$route]),'handler not publicly routable: '.$route);
}
$list=rpc('tools/list')->get_data();
check(count($list['result']['tools']??array())>35,'catalog populated');
file_put_contents($fixture.'/catalog.json',wp_json_encode($list));
$upload_before=(int)wp_count_posts('attachment')->inherit;
$local_upload=data(tool('request_local_upload'));
$local_upload_id=$local_upload['upload_id']??'';
check(preg_match('/^[a-f0-9]{48}$/D',$local_upload_id) && ($local_upload['status']??'')==='waiting' && str_starts_with($local_upload['upload_url']??'',admin_url('admin-post.php')),'local upload request returns a WordPress browser link without writing media');
check((data(tool('check_local_upload',array('upload_id'=>$local_upload_id)))['status']??'')==='waiting','same grant can poll local upload');
$upload_foreign_conn=UWNext_Auth::create_connection($admin->ID,'Upload fixture second grant');
$upload_foreign_token=UWNext_Auth::issue($upload_foreign_conn,'manual',false)['access_token'];
check(!empty(tool('check_local_upload',array('upload_id'=>$local_upload_id),$upload_foreign_token)['result']['isError']),'same user on a different connection cannot poll upload');
check((int)wp_count_posts('attachment')->inherit===$upload_before,'request and poll create no media attachment');
if(preg_match('/^[a-f0-9]{48}$/D',$local_upload_id)) {
    $upload_row=UWNext_Store::get('upload_session',$local_upload_id);
    $upload_row['expires']=time()-1;
    update_option(UWNext_Store::key('upload_session',$local_upload_id),$upload_row,false);
    check((data(tool('check_local_upload',array('upload_id'=>$local_upload_id)))['status']??'')==='expired','upload session expiry is explicit');
    UWNext_Store::delete('upload_session',$local_upload_id);
}
UWNext_Auth::revoke($upload_foreign_conn);
check(is_wp_error(UWNext_REST::instance()->upload_local_media(__FILE__,'untrusted.php')),'local upload refuses non-browser temp paths before media handling');

$site=tool('site_info');check(empty($site['result']['isError'])&&isset(data($site)['site_name']),'authenticated site read');
check(rpc('tools/list',array(),str_repeat('0',96))->get_status()===401,'invalid token refused');
$fixture_post_id=wp_insert_post(array('post_title'=>'Next fixture','post_content'=>'Original fixture body','post_status'=>'draft','post_author'=>$admin->ID));
$args=array('target_type'=>'post','post_id'=>$fixture_post_id,'field'=>'post_title','old_content'=>'Next fixture','new_content'=>'Changed fixture');
$first=data(tool('content_edit',$args));check(($first['code']??'')==='approval_required','mutation stops at local approval');
check(get_post($fixture_post_id)->post_title==='Next fixture','unapproved call makes no content change');
check(!UWNext_Tools::executing(),'private execution context closed');
$receipt=tool('operation_receipt',array('operation_id'=>$first['data']['approval_id']??str_repeat('0',48)));
check(empty($receipt['result']['isError']),'connection-scoped receipt available');
check(is_wp_error(UWNext_Op_Proof::verify(new WP_REST_Request(),'unused','unused')),'hosted proof cannot authorize locally');
$cli=data(tool('cli_run',array('command'=>'option get blogname')));check(($cli['code']??'')==='approval_required','CLI uses local approval');
$snippet=data(tool('code_snippet',array('action'=>'list')));check(($snippet['code']??'')!=='uwnext_op_proof_missing','snippet capability no longer depends on hosted proof');
check($network===0,'smoke operations perform zero outbound HTTP requests');

// Exercise a real local mutation through the simulated browser transition.
// These are fixture-only approvals, never production or connector approval IDs.
$aid=$first['data']['approval_id'];
check(UWNext_Admin::approve($aid,$admin->ID),'fixture browser approves exact content change');
$wrong=$args;$wrong['new_content']='Different change';$wrong['approval_id']=$aid;
check((data(tool('content_edit',$wrong))['code']??'')==='approval_invalid','changed arguments refused');
$args['approval_id']=$aid;
$write=tool('content_edit',$args);
check(empty($write['result']['isError'])&&get_post($fixture_post_id)->post_title==='Changed fixture','approved content change executes');
check((data(tool('content_edit',$args))['code']??'')==='approval_invalid','spent local approval refused');
$receipt=data(tool('operation_receipt',array('operation_id'=>$aid)));
check(in_array('completed',array_column($receipt,'status'),true),'completed operation receipt recorded');
$other=UWNext_Auth::create_connection($admin->ID,'Other local connection');
$other_token=UWNext_Auth::issue($other,'manual',false)['access_token'];
check(data(tool('operation_receipt',array('operation_id'=>$aid),$other_token))===array(),'same-user different-connection receipt isolation');
// A scoped historical reason must survive atomic removal of an expired approval.
$expiry_args=array('command'=>'option get blogname');
$expiry_gate=data(tool('cli_run',$expiry_args));$expiry_id=$expiry_gate['data']['approval_id'];
$expiry_row=UWNext_Store::get('approval',$expiry_id);
check(UWNext_Store::consume('approval',$expiry_id,$expiry_row),'fixture removes pending row to simulate passage of time');
$expiry_row['expires']=time()-1;UWNext_Store::put('approval',$expiry_id,$expiry_row);
UWNext_Store::cleanup();
$expiry_args['approval_id']=$expiry_id;$expired=data(tool('cli_run',$expiry_args));
check(($expired['data']['approval_status']??'')==='expired','cleaned-up approval reports expired for originating connection');
$foreign=data(tool('cli_run',$expiry_args,$other_token));
check(($foreign['data']['approval_status']??'')==='invalid','foreign connection cannot learn terminal approval status');
UWNext_Auth::revoke($other);
check(rpc('tools/list',array(),$other_token)->get_status()===401,'revoked local connection refused');
// Restore the main request's authentication context before direct helper calls.
rpc('tools/list');
$rest=tool('rest_api_read',array('path'=>'/wp/v2/posts/'.$fixture_post_id,'parameters'=>array('context'=>'edit')));
check(empty($rest['result']['isError'])&&(data($rest)['id']??0)===$fixture_post_id,'native WordPress REST read orchestration');
$restwrite=data(tool('rest_api_write',array('path'=>'/wp/v2/posts/'.$fixture_post_id,'parameters'=>array('title'=>'Not approved'),'method'=>'POST')));
check(($restwrite['code']??'')==='approval_required'&&get_post($fixture_post_id)->post_title==='Changed fixture','REST mutation gated before native dispatch');
foreach(array('/unlimited-wp-mcp-next/v1/mcp','/wp/v2/posts?x=y','/wp/v2/../settings','https://example.invalid/wp-json/wp/v2/posts','/wp/v2/%70osts') as $path) {
    $value=tool('rest_api_read',array('path'=>$path));
    check(isset($value['error'])||!empty($value['result']['isError']),'REST path rejects control-plane recursion or malformed path');
}
foreach(array('uwnext_access_fake','uwnext_write_lock','uwmcp_access_fake','wpvibe_op_proof_key') as $name) {
    $value=data(tool('content_search',array('target_type'=>'option','option_name'=>$name,'pattern'=>'fixture')));
    check(($value['code']??'')==='blocked_option','security options unavailable through content handler: '.$name);
}
check(!in_array('op_proof_v2',data(tool('site_info'))['features'],true),'site info does not advertise hosted proof support');
check(!UWNext_Tools::executing(),'execution context resets after fixture writes');
check($network===0,'expanded integration performs zero outbound HTTP requests');
$sql_args=array('command'=>'db query "SELECT 1 AS fixture_value"');
$sql_result=tool('cli_run',$sql_args);
check(empty($sql_result['result']['isError'])&&str_contains(data($sql_result)['stdout']??'','fixture_value'),'plain SQL read executes without browser approval through retained native handler');
$alias_result=tool('cli_run',array('command'=>'db query "SELECT 1 AS uwnext_fixture"'));
check(empty($alias_result['result']['isError'])&&str_contains(data($alias_result)['stdout']??'','uwnext_fixture'),'literal SELECT accepts an alias that resembles plugin state');
foreach(array('db query "DELETE FROM {prefix}options"','db query "DROP TABLE {prefix}users"','db query "UPDATE {prefix}usermeta SET meta_value=1"','db query "DELETE FROM {prefix}uwnext_events"','option get uwnext_write_lock','option update uwmcp_write_lock fake') as $command) {
    $value=data(tool('cli_run',array('command'=>$command)));
    check(isset($value['code'])&&$value['code']!=='approval_required','protected SQL/CLI state refused before approval');
}
$search=data(tool('cli_run',array('command'=>'search-replace fixture changed {prefix}posts --dry-run')));
check(($search['code']??'')==='approval_required','search-replace now reaches own approval');
global $wpdb;
$wpdb->query("CREATE TABLE IF NOT EXISTS {$wpdb->prefix}migration_fixture (id INTEGER PRIMARY KEY, value TEXT)");
$wpdb->query("DELETE FROM {$wpdb->prefix}migration_fixture");
$wpdb->insert($wpdb->prefix.'migration_fixture',array('id'=>1,'value'=>'before'));
$sql_write_args=array('command'=>'db query "UPDATE {prefix}migration_fixture SET value=\'after\' WHERE id=1"');
$sql_write_gate=data(tool('cli_run',$sql_write_args));
check(($sql_write_gate['code']??'')==='approval_required','SQL row mutation requires local approval');
check($wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='before','SQL preview does not mutate fixture row');
$sql_write_id=$sql_write_gate['data']['approval_id']??'';
check(UWNext_Admin::approve($sql_write_id,$admin->ID),'fixture browser approves exact SQL mutation');
$sql_receipt=data(tool('operation_receipt',array('operation_id'=>$sql_write_id)));
check(in_array('approved',array_column($sql_receipt,'status'),true),'browser approval is visible to the requesting connection');
$sql_write_args['approval_id']=$sql_write_id;$sql_write_result=tool('cli_run',$sql_write_args);
check(empty($sql_write_result['result']['isError'])&&$wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='after','approved SQL mutation executes native handler');
$dry_args=array('command'=>'search-replace Changed Replaced {prefix}posts --dry-run');
$dry_gate=data(tool('cli_run',$dry_args));$dry_id=$dry_gate['data']['approval_id']??'';
check(UWNext_Admin::approve($dry_id,$admin->ID),'fixture browser approves search-replace dry run');
$dry_args['approval_id']=$dry_id;$dry_result=tool('cli_run',$dry_args);
check(empty($dry_result['result']['isError'])&&get_post($fixture_post_id)->post_title==='Changed fixture','native search-replace dry run leaves content unchanged');
$dry_data=data($dry_result);
check(($dry_data['result_type']??'')==='preview'&&($dry_data['preview']??false)===true&&($dry_data['mutation_performed']??true)===false,'CLI dry run is explicitly a non-mutating preview');
check(UWNext_Store::approval_history($dry_id,$admin->ID)==='previewed','dry-run receipt is previewed, not completed mutation');
check(($dry_gate['data']['preview']??false)===true&&($dry_gate['data']['mutation_performed']??true)===false,'approval request is labeled a non-mutating preview');
$fleet_core=data(tool('cli_run',array('command'=>'core version','confirm_write'=>false)));
$fleet_core_value=json_decode($fleet_core['stdout']??'',true);
check(($fleet_core['exit_code']??-1)===0&&($fleet_core_value['version']??'')===get_bloginfo('version'),'fleet version readback works with normal approvals enabled');
$fleet_plugin=data(tool('cli_run',array('command'=>'plugin status unlimited-wp-mcp-next','confirm_write'=>false)));
check(($fleet_plugin['code']??'')==='protected_state','fleet observation retains native plugin self-management protection');
// Exact gateway command against a real installed fixture and synthetic update metadata.
$fleet_fixture='stock-fleet-fixture.php';
$fleet_file=WP_PLUGIN_DIR.'/'.$fleet_fixture;
if(is_file($fleet_file)) { throw new RuntimeException("Unexpected stock fixture collision"); }
file_put_contents($fleet_file,"<?php\n/*\nPlugin Name: Stock Fleet Fixture\nVersion: 1.0.0\n*/\n",LOCK_EX);
wp_clean_plugins_cache(false);
$fleet_offer_filter=static function() use($fleet_fixture) {
    return (object)array('last_checked'=>time(),'checked'=>array($fleet_fixture=>'1.0.0'),'response'=>array(
        $fleet_fixture=>(object)array('slug'=>'stock-fleet-fixture','new_version'=>'2.0.0')
    ),'no_update'=>array(),'translations'=>array());
};
add_filter('pre_site_transient_update_plugins',$fleet_offer_filter,PHP_INT_MAX);
try {
    $fleet_obs=data(tool('cli_run',array('command'=>'plugin update --all --dry-run','confirm_write'=>false)));
    $fleet_available=json_decode($fleet_obs['stdout']??'',true);
    $fleet_stock_offers=array_values(array_filter($fleet_available['updates_available']??array(),static function($offer){return ($offer['slug']??'')==='stock-fleet-fixture';}));
    check(($fleet_obs['exit_code']??-1)===0&&($fleet_obs['mutation_performed']??true)===false&&count($fleet_stock_offers)===1
        &&$fleet_stock_offers[0]['current_version']==='1.0.0'&&$fleet_stock_offers[0]['new_version']==='2.0.0',
        'fleet discovers a positive stock plugin offer in read-only preview');
    $fleet_write=data(tool('cli_run',array('command'=>'plugin update stock-fleet-fixture --expect-version=2.0.0','confirm_write'=>true,'detach'=>true)));
    check(($fleet_write['code']??'')==='approval_required'&&get_plugin_data($fleet_file)['Version']==='1.0.0',
        'offered plugin remains unchanged until its exact approved update');
} finally {
    remove_filter('pre_site_transient_update_plugins',$fleet_offer_filter,PHP_INT_MAX);
    if(is_file($fleet_file)) { unlink($fleet_file); }
    wp_clean_plugins_cache(false);
}
$fleet_detached=data(tool('cli_run',array('command'=>'core version','confirm_write'=>false,'detach'=>true)));
check(($fleet_detached['code']??'')==='approval_required','a detached request cannot use the fleet observation lane');
$fleet_confirmed=data(tool('cli_run',array('command'=>'core version','confirm_write'=>true)));
check(($fleet_confirmed['code']??'')==='approval_required','write confirmation cannot use the fleet observation lane');
$job_args=array('command'=>'db query "UPDATE {prefix}migration_fixture SET value=\'background\' WHERE id=1"','detach'=>true);
$job_gate=data(tool('cli_run',$job_args));$job_id=$job_gate['data']['approval_id']??'';
check(($job_gate['code']??'')==='approval_required'&&UWNext_Admin::approve($job_id,$admin->ID),'detached command requires exact fixture approval');
$job_args['approval_id']=$job_id;$queued=data(tool('cli_run',$job_args));
check(($queued['status']??'')==='queued'&&$wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='after','queue returns before executing mutation');
check(is_array(UWNext_Store::get('job',$job_id)),'queue authority stored independently of consumed approval');
do_action('uwnext_job',$job_id);
check($wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='background','own cron worker executes approved native command');
$job_events=data(tool('operation_receipt',array('operation_id'=>$job_id)));
check(in_array('queued',array_column($job_events,'status'),true)&&in_array('completed',array_column($job_events,'status'),true),'background operation has queued and completed receipts');
do_action('uwnext_job',$job_id);
$job_again=data(tool('operation_receipt',array('operation_id'=>$job_id)));
check(count($job_again)===count($job_events)&&!UWNext_Store::get('job',$job_id),'background job is single-use with no automatic retry');

// Exercise the shipped detached CLI path with disposable accounts and drafts.
$source_user=wp_create_user('fixture_reassign_source',wp_generate_password());
$recipient_user=wp_create_user('fixture_reassign_recipient',wp_generate_password());
if(!is_int($source_user)||!is_int($recipient_user)) { throw new RuntimeException('Could not create reassignment fixture accounts'); }
$owned_draft=wp_insert_post(array('post_title'=>'Reassign fixture','post_status'=>'draft','post_author'=>$source_user),true);
if(is_wp_error($owned_draft)) { throw new RuntimeException('Could not create reassignment fixture draft'); }
$transfer=array('command'=>"user delete $source_user --reassign=$recipient_user",'confirm_write'=>true,'detach'=>true);
$gate=data(tool('cli_run',$transfer));
$operation=$gate['data']['approval_id']??'';
check(($gate['code']??'')==='approval_required'&&UWNext_Admin::approve($operation,$admin->ID),'user reassignment requires exact approval');
$changed=$transfer;
$changed['command']="user delete $source_user --reassign=".$admin->ID;
$refusal=tool('cli_run',$changed+array('approval_id'=>$operation));
check(!empty($refusal['result']['isError'])&&!UWNext_Store::get('job',$operation),'changing the approved recipient cannot queue reassignment');
$queued=data(tool('cli_run',$transfer+array('approval_id'=>$operation)));
check(($queued['status']??'')==='queued'&&!UWNext_Store::get('approval',$operation)&&(int)get_post_field('post_author',$owned_draft)===$source_user,'approved transfer queues once before ownership changes');
do_action('uwnext_job',$operation);
check(!get_userdata($source_user)&&get_userdata($recipient_user)&&(int)get_post_field('post_author',$owned_draft)===$recipient_user&&get_post_status($owned_draft)==='draft','native worker removes the source account and reassigns its draft');
check((int)get_post_field('post_author',$fixture_post_id)===(int)$admin->ID,'unrelated fixture draft keeps its owner');
$transfer_receipt=data(tool('operation_receipt',array('operation_id'=>$operation)));
check(array_column($transfer_receipt,'status')===array('approval_requested','approved','consumed','queued','started','completed'),'reassignment has a single complete operation history');
do_action('uwnext_job',$operation);
check(!UWNext_Store::get('job',$operation)&&data(tool('operation_receipt',array('operation_id'=>$operation)))===$transfer_receipt,'second delivery leaves the completed reassignment receipt unchanged');

// A recipient can disappear after approval but before the worker runs.
$missing_recipient=wp_create_user('fixture_departed_recipient',wp_generate_password());
if(!is_int($missing_recipient)) { throw new RuntimeException('Could not create disposable recipient'); }
// The preceding successful transfer left $recipient_user owning $owned_draft.
$stale_args=array('command'=>"user delete $recipient_user --reassign=$missing_recipient",'confirm_write'=>true,'detach'=>true);
$stale_gate=data(tool('cli_run',$stale_args));
$stale_op=$stale_gate['data']['approval_id']??'';
if(($stale_gate['code']??'')!=='approval_required'||!UWNext_Admin::approve($stale_op,$admin->ID)) { throw new RuntimeException('Expected exact approval for stale-recipient fixture'); }
$stale_queue=data(tool('cli_run',$stale_args+array('approval_id'=>$stale_op)));
if(($stale_queue['status']??'')!=='queued'||!wp_delete_user($missing_recipient)) { throw new RuntimeException('Could not prepare queued recipient change'); }
do_action('uwnext_job',$stale_op);
$failure_receipt=data(tool('operation_receipt',array('operation_id'=>$stale_op)));
check(array_column($failure_receipt,'status')===array('approval_requested','approved','consumed','queued','started','failed'),'missing recipient persists a terminal failure');
do_action('uwnext_job',$stale_op);
check(!UWNext_Store::get('job',$stale_op)&&data(tool('operation_receipt',array('operation_id'=>$stale_op)))===$failure_receipt,'repeated delivery preserves the failed operation receipt');
check(get_userdata($recipient_user)&&(int)get_post_field('post_author',$owned_draft)===$recipient_user,'failed reassignment preserves the source account and its draft');

$inline_args=array('command'=>'db query "UPDATE {prefix}migration_fixture SET value=\'inline-background\' WHERE id=1"','detach'=>true);
$inline_gate=data(tool('cli_run',$inline_args));$inline_id=$inline_gate['data']['approval_id']??'';
check(UWNext_Admin::approve($inline_id,$admin->ID),'approve isolated inline background fixture');
$inline_args['approval_id']=$inline_id;
$no_cron=static function(){return new WP_Error('fixture_cron_unavailable','Fixture prevents scheduling');};
add_filter('pre_schedule_event',$no_cron,10,1);
$inline_response=rpc('tools/call',array('name'=>'cli_run','arguments'=>(object)$inline_args));
remove_filter('pre_schedule_event',$no_cron,10);
set_transient('uwnext_loopback_ok','0',HOUR_IN_SECONDS);
$served_req=new WP_REST_Request('POST','/'.UWNext_NS.'/mcp');
UWNext_Jobs::serve(false,$inline_response,$served_req);
check($wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='inline-background','background command runs once when cron and loopback are unavailable');
$inline_receipt=data(tool('operation_receipt',array('operation_id'=>$inline_id)));
check(in_array('completed',array_column($inline_receipt,'status'),true),'inline background completion receipt is recoverable');
$loop_args=array('command'=>'db query "UPDATE {prefix}migration_fixture SET value=\'loopback-background\' WHERE id=1"','detach'=>true);
$loop_gate=data(tool('cli_run',$loop_args));$loop_id=$loop_gate['data']['approval_id']??'';
check(UWNext_Admin::approve($loop_id,$admin->ID),'approve isolated loopback background fixture');
$loop_args['approval_id']=$loop_id;
$loop_response=rpc('tools/call',array('name'=>'cli_run','arguments'=>(object)$loop_args));
$handoff=null;
$intercept=static function($pre,$args,$url)use(&$handoff){if(str_contains(urldecode($url),'/job/run')){$handoff=$args['body'];return array('response'=>array('code'=>202),'body'=>'');}return $pre;};
add_filter('pre_http_request',$intercept,5,3);
set_transient('uwnext_loopback_ok','1',HOUR_IN_SECONDS);
UWNext_Jobs::serve(false,$loop_response,$served_req);
remove_filter('pre_http_request',$intercept,5);
$loop_request=new WP_REST_Request('POST','/'.UWNext_NS.'/job/run');
$loop_request->set_body_params(array('operation_id'=>$loop_id,'token'=>str_repeat('0',64)));
check(rest_do_request($loop_request)->get_status()===403&&is_array(UWNext_Store::get('job',$loop_id)),'invalid loopback token cannot consume job');
check(is_array($handoff)&&($handoff['operation_id']??'')===$loop_id,'one-time loopback handoff prepared');
if(is_array($handoff)) {
    $loop_request->set_body_params($handoff);
    check(rest_do_request($loop_request)->get_status()===202&&$wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='loopback-background','valid loopback token runs exact approved job');
    check(rest_do_request($loop_request)->get_status()===403,'loopback token replay refused');
}
delete_transient('uwnext_loopback_ok');
$job_connection=UWNext_Auth::create_connection($admin->ID,'Revoked job fixture');$job_token=UWNext_Auth::issue($job_connection,'manual',false)['access_token'];
$revoked_args=array('command'=>'db query "UPDATE {prefix}migration_fixture SET value=\'revoked\' WHERE id=1"','detach'=>true);
$revoked_gate=data(tool('cli_run',$revoked_args,$job_token));$revoked_id=$revoked_gate['data']['approval_id']??'';
UWNext_Admin::approve($revoked_id,$admin->ID);$revoked_args['approval_id']=$revoked_id;tool('cli_run',$revoked_args,$job_token);
UWNext_Auth::revoke($job_connection);do_action('uwnext_job',$revoked_id);
check($wpdb->get_var("SELECT value FROM {$wpdb->prefix}migration_fixture WHERE id=1")==='loopback-background','revocation before background execution prevents mutation');
rpc('tools/list');
require __DIR__.'/acceptance.php';
require __DIR__.'/security.php';
rpc('tools/list');
require __DIR__.'/theme.php';
require __DIR__.'/file-search.php';
require __DIR__.'/file-list.php';
require __DIR__.'/file-inspection.php';
require __DIR__.'/file-compile-sources.php';
foreach(UWNext_Resources::SKILLS as $skill) {
    $guidance=data(tool('load_skill',array('name'=>$skill)));
    check(!empty($guidance['guidance'])&&str_contains($guidance['authorization']??'','browser approval'),'independent local workflow: '.$skill);
}
$unknown_skill=tool('load_skill',array('name'=>'../wp-config.php'));
check(isset($unknown_skill['error'])||!empty($unknown_skill['result']['isError']),'workflow loader refuses arbitrary paths');
require __DIR__.'/image-search.php';
require __DIR__.'/plugin-rest.php';
echo "RESULT $passed passed, $failed failed\n";
exit($failed?1:0);
