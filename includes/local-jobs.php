<?php
/** Independent, single-use background jobs for locally approved CLI operations. */
defined('ABSPATH') || exit;

final class UWNext_Jobs {
    use UWNext_Request_Detach;
    private static $pending=array();
    public static function enqueue($operation,$approval) {
        $token=bin2hex(random_bytes(32));
        $approval['handoff_hash']=hash('sha256',$token);
        if(!UWNext_Store::put('job',$operation,$approval)) {
            return new WP_Error('job_exists','This operation already has a job. Inspect its receipt.',array('status'=>409));
        }
        if(!UWNext_Store::log('cli_run','queued',$operation)) {
            UWNext_Store::consume('job',$operation,$approval);
            return new WP_Error('audit_unavailable','The queue receipt could not be stored. Nothing executed.',array('status'=>503));
        }
        // Preserve cron as a fallback, but never rely on it to deliver the job.
        wp_schedule_single_event(time()+1,'uwnext_job',array($operation),true);
        self::$pending[$operation]=$token;
        return array('status'=>'queued','operation_id'=>$operation,'message'=>'WordPress will hand off this approved operation once. Poll operation_receipt; never resubmit an uncertain write.');
    }
    public static function register() {
        register_rest_route(UWNext_NS,'/job/run',array('methods'=>'POST','callback'=>array(__CLASS__,'loopback'),'permission_callback'=>'__return_true'));
    }
    public static function loopback($request) {
        $op=$request->get_param('operation_id');$token=$request->get_param('token');
        if(!UWNext_Auth::secure()||!is_string($op)||!preg_match('/^[a-f0-9]{48}$/D',$op)||!is_string($token)||!preg_match('/^[a-f0-9]{64}$/D',$token)) { return new WP_Error('job_unavailable','Background handoff unavailable.',array('status'=>403)); }
        $row=UWNext_Store::get('job',$op);
        if(!is_array($row)||!isset($row['handoff_hash'])||!hash_equals($row['handoff_hash'],hash('sha256',$token))) { return new WP_Error('job_unavailable','Background handoff unavailable.',array('status'=>403)); }
        // The same atomic claim, approved payload and live grant checks apply
        // whichever delivery path wins. A second request cannot run the command.
        self::run($op);
        return new WP_REST_Response(array('accepted'=>true),202,array('Cache-Control'=>'no-store'));
    }
    public static function serve($served,$response,$request) {
        if($served||$request->get_route()!=='/'.UWNext_NS.'/mcp'||!($response instanceof WP_REST_Response)) { return $served; }
        $body=$response->get_data();
        if(!is_array($body)) { return $served; }
        $content=$body['result']['content'][0]['text']??'';
        $payload=is_string($content)?json_decode($content,true):null;
        $op=is_array($payload)?($payload['operation_id']??''):'';
        if(($payload['status']??'')!=='queued'||!is_string($op)||!isset(self::$pending[$op])) { return $served; }
        $token=self::$pending[$op];unset(self::$pending[$op]);
        if(!UWNext_Store::get('job',$op)) { return $served; }
        $helper=new self();
        // This hook runs after native dispatch releases the request's write lock.
        if(null!==$helper->finish_request_function()) {
            $helper->release_response($response);
            self::run($op);
            return true;
        }
        if($helper->probe_loopback()) {
            $helper->post_loopback(UWNext_NS.'/job/run',array('operation_id'=>$op,'token'=>$token));
            return $served;
        }
        // A host unable to detach or reach itself still performs the exact
        // approved operation once; receipt recovery handles an HTTP timeout.
        self::run($op);
        return $served;
    }
    private static function active($connection,$user) {
        if(str_starts_with($connection,'app:')) {
            $parts=explode(':',$connection,3);
            return count($parts)===3&&(int)$parts[1]===$user&&(bool)WP_Application_Passwords::get_user_application_password($user,$parts[2]);
        }
        $grant=UWNext_Store::get('connection',$connection);
        return $grant&&!empty($grant['active'])&&(int)$grant['user']===$user;
    }
    public static function run($operation) {
        if(!is_string($operation)||!preg_match('/^[a-f0-9]{48}$/D',$operation)) { return; }
        $row=UWNext_Store::get('job',$operation);
        if(!$row||!UWNext_Store::consume('job',$operation,$row)) { return; }
        $previous_user=get_current_user_id();$previous_connection=UWNext_Auth::$connection;$locked=false;$started=false;$terminal=false;
        try {
            UWNext_Auth::$connection=(string)($row['connection']??'');
            $user=(int)($row['user']??0);wp_set_current_user($user);
            if(empty($row['approved'])||($row['site']??null)!==site_url()||($row['expires']??0)<=time()||!get_user_by('id',$user)||!self::active(UWNext_Auth::$connection,$user)) {
                UWNext_Store::log('cli_run','job_authority_expired',$operation);return;
            }
            $payload=UWNext_Store::decrypt($row['payload']);
            if(!is_array($payload)||!isset($payload['arguments'])||!hash_equals($row['digest'],UWNext_Store::digest('cli_run',$payload['arguments']))) {
                UWNext_Store::log('cli_run','job_payload_invalid',$operation);return;
            }
            // Register private descriptors in the ordinary cron request too.
            rest_get_server();
            $tool=UWNext_Tools::definitions()['cli_run'];$args=$payload['arguments'];
            $valid=UWNext_Tools::validate($tool,$args);
            if(is_wp_error($valid)||!current_user_can('manage_options')) { UWNext_Store::log('cli_run','denied',$operation);return; }
            $cli=new UWNext_CLI();$policy=$cli->uwnext_preview($args['command']);
            if(is_wp_error($policy)) { UWNext_Store::log('cli_run','denied',$operation);return; }
            $locked=add_option('uwnext_write_lock',$operation,'',false);
            if(!$locked) { UWNext_Store::log('cli_run','job_busy_not_started',$operation);return; }
            if(!UWNext_Store::log('cli_run','started',$operation)) { return; }
            $started=true;
            register_shutdown_function(static function() use (&$terminal,&$started,$operation,$row) {
                if($started&&!$terminal) { UWNext_Store::log('cli_run','host_failure',$operation,$row['connection'],$row['user']); }
            });
            $cli->set_detached(true);
            $out=isset($payload['preview']['operation'])
                ? $cli->run_approved($args['command'],!empty($args['confirm_write']),wp_json_encode($payload['preview']))
                : $cli->run($args['command'],!empty($args['confirm_write']));
            $failed=is_wp_error($out)||($out instanceof WP_REST_Response&&($out->get_status()>=400||!empty($out->get_data()['exit_code'])));
            $previewed=$out instanceof WP_REST_Response && !empty($out->get_data()['preview']);
            UWNext_Store::log('cli_run',$failed?'failed':($previewed?'previewed':'completed'),$operation);
        } catch(Throwable $error) {
            UWNext_Store::log('cli_run','host_failure',$operation);
        } finally {
            $terminal=true;
            if($locked&&get_option('uwnext_write_lock')===$operation) {delete_option('uwnext_write_lock');}
            UWNext_Auth::$connection=$previous_connection;wp_set_current_user($previous_user);
        }
    }
}
add_action('uwnext_job',array('UWNext_Jobs','run'));
add_action('rest_api_init',array('UWNext_Jobs','register'));
add_filter('rest_pre_serve_request',array('UWNext_Jobs','serve'),20,3);
