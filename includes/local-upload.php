<?php
defined('ABSPATH') || exit;
/** Local-device upload sessions: the signed-in WordPress user, not an AI tool,
 * selects and submits the actual image bytes. Reuse the native media checks. */
final class UWNext_Local_Upload {
    private static function error() { return new WP_Error('upload_unavailable','Upload session unavailable for this WordPress connection.',array('status'=>403)); }
    private static function active($row) {
        if(!is_array($row) || (int)($row['user']??0)!==get_current_user_id() || !current_user_can('upload_files')) { return false; }
        $grant=UWNext_Store::get('connection',$row['connection']??'');
        return is_array($grant) && !empty($grant['active']) && (int)$grant['user']===(int)$row['user'] && ($row['site']??'')===site_url();
    }
    private static function row($id) {
        return is_string($id) && preg_match('/^[a-f0-9]{48}$/D',$id) ? UWNext_Store::get('upload_session',$id) : false;
    }
    public static function request() {
        $id=UWNext_Store::id();
        $row=array('id'=>$id,'user'=>get_current_user_id(),'connection'=>UWNext_Auth::$connection,'site'=>site_url(),'expires'=>time()+1800,'status'=>'waiting','files'=>array());
        if(!self::active($row)||!UWNext_Store::put('upload_session',$id,$row)) { return self::error(); }
        return array('upload_id'=>$id,'upload_url'=>admin_url('admin-post.php?action=uwnext_upload_session&upload_id='.$id),'status'=>'waiting','expires_at'=>$row['expires']);
    }
    public static function status($id) {
        $row=self::row($id);
        if(!self::active($row)||!hash_equals($row['connection'],UWNext_Auth::$connection)) { return self::error(); }
        $status=$row['status'];
        if($status==='waiting' && $row['expires']<=time()) { $status='expired'; }
        elseif($status==='processing' && ($row['started']??0)+900<time()) { $status='uncertain'; }
        return array('upload_id'=>$id,'status'=>$status,'files'=>$row['files'],'expires_at'=>$row['expires']);
    }
    private static function replace($previous,$next) {
        global $wpdb;
        $key=UWNext_Store::key('upload_session',$previous['id']);
        $n=$wpdb->query($wpdb->prepare("UPDATE {$wpdb->options} SET option_value=%s WHERE option_name=%s AND option_value=%s",maybe_serialize($next),$key,maybe_serialize($previous)));
        wp_cache_delete($key,'options');
        return 1===$n;
    }
    public static function browser() {
        $id=isset($_REQUEST['upload_id'])&&is_string($_REQUEST['upload_id'])?sanitize_text_field(wp_unslash($_REQUEST['upload_id'])):'';
        $row=self::row($id);
        if(!self::active($row)||$row['status']!=='waiting'||$row['expires']<=time()) { wp_die('Upload session is unavailable or expired. Return to your AI client.','Upload unavailable',array('response'=>403)); }
        if(($_SERVER['REQUEST_METHOD']??'GET')==='POST') {
            check_admin_referer('uwnext_upload_'.$id);
            $files=$_FILES['images']??null;
            if(!is_array($files)||!isset($files['name'],$files['tmp_name'],$files['error'])||!is_array($files['name'])||count($files['name'])<1||count($files['name'])>5) { wp_die('Select one to five images.','Invalid files',array('response'=>400)); }
            $next=$row;$next['status']='processing';$next['started']=time();$next['expires']=time()+DAY_IN_SECONDS;
            if(!self::replace($row,$next)) { wp_die('This session has already been submitted. Check its status, do not retry.','Upload unavailable',array('response'=>409)); }
            foreach($files['name'] as $index=>$name) {
                $result=null;$tmp=$files['tmp_name'][$index]??null;
                if(is_string($name)&&is_string($tmp)&&($files['error'][$index]??UPLOAD_ERR_NO_FILE)===UPLOAD_ERR_OK&&self::active($next)) {
                    try { $result=UWNext_REST::instance()->upload_local_media($tmp,$name); }
                    catch(Throwable $error) { $result=null; }
                }
                $out=$result instanceof WP_REST_Response?$result->get_data():null;
                $new=$next;
                $new['files'][]=is_array($out)&&!empty($out['attachment_id'])?array('filename'=>sanitize_file_name($name),'attachment_id'=>(int)$out['attachment_id'],'url'=>$out['url'],'mime_type'=>$out['mime_type'],'status'=>'uploaded'):array('filename'=>is_string($name)?sanitize_file_name($name):'image','status'=>'uncertain','message'=>'Inspect the media library before resubmitting an uncertain file.');
                if(!self::replace($next,$new)) { wp_die('Status could not be recorded. Inspect the media library; do not resubmit.','Upload uncertainty',array('response'=>409)); }
                $next=$new;
                if(end($next['files'])['status']==='uncertain') { break; }
            }
            $new=$next;$new['status']=count($next['files'])===count($files['name'])&&count(array_filter($next['files'],static function($f){return $f['status']==='uploaded';}))===count($files['name'])?'ready':'review_required';
            if(!self::replace($next,$new)) { wp_die('Inspect the media library before retrying.','Upload uncertainty',array('response'=>409)); }
            wp_die('Upload submission recorded. Return to your AI client to check the result.','Upload recorded',array('response'=>200));
        }
        nocache_headers();header('Content-Type: text/html; charset=UTF-8');header('Referrer-Policy: no-referrer');header("Content-Security-Policy: default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><title>Upload images to WordPress</title><main><h1>Upload images to this WordPress site</h1><p>Select up to five images. Each is limited to the site upload limit or 8 MB, whichever is smaller. The selected files will be added to the media library after you submit.</p><form method="post" action="'.esc_url(admin_url('admin-post.php')).'" enctype="multipart/form-data"><input type="hidden" name="action" value="uwnext_upload_session"><input type="hidden" name="upload_id" value="'.esc_attr($id).'">'.wp_nonce_field('uwnext_upload_'.$id,'_wpnonce',true,false).'<label>Image files <input type="file" name="images[]" accept="image/*,.svg" multiple required></label><p><button type="submit">Upload selected images</button></p></form></main></html>';
        exit;
    }
}
