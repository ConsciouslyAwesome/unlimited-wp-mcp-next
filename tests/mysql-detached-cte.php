<?php
// Run only in the disposable, network-disabled acceptance container.
function fixture_require($condition, $message) {
    if (!$condition) {
        throw new RuntimeException($message);
    }
}

fixture_require(PHP_SAPI === 'cli' && getenv('UWNEXT_MYSQL_FIXTURE') === '1', 'Fixture entry point required');
fixture_require(glob('/sys/class/net/*') === array('/sys/class/net/lo'), 'Network isolation required');
$core = '/fixture/wordpress';
require $core . '/wp-load.php';
global $wpdb, $wp_version;
fixture_require($wp_version === '7.2' && get_class($wpdb) === 'wpdb' && extension_loaded('mysqli'), 'Expected stock WordPress 7.2 and mysqli');
fixture_require(DB_NAME === 'cte_fixture' && DB_HOST === 'localhost:/fixture/socket/mysql.sock', 'Unexpected fixture database');
fixture_require($wpdb->db_version() === '8.4.13', 'Unexpected MySQL version');
fixture_require(get_option('active_plugins') === array('unlimited-wp-mcp-next/unlimited-wp-mcp-next.php'), 'Unexpected active plugins');
fixture_require(has_filter('pre_wp_mail') && has_filter('pre_http_request'), 'Fixture bootstrap guards missing');
$admin = get_user_by('login', 'cte_fixture_admin');
fixture_require($admin && user_can($admin, 'manage_options'), 'Missing synthetic administrator');
wp_set_current_user($admin->ID);
$connection = UWNext_Auth::create_connection($admin->ID, 'Synthetic CTE acceptance');
$token = UWNext_Auth::issue($connection, 'manual', false)['access_token'];
function fixture_call($name, $args, $token) {
    $request = new WP_REST_Request('POST', '/' . UWNext_NS . '/mcp');
    $request->set_header('authorization', 'Bearer ' . $token);
    $request->set_header('content-type', 'application/json');
    $request->set_header('accept', 'application/json, text/event-stream');
    $request->set_header('mcp-protocol-version', '2025-11-25');
    $request->set_body(wp_json_encode(array('jsonrpc'=>'2.0', 'id'=>1, 'method'=>'tools/call',
        'params'=>array('name'=>$name, 'arguments'=>$args))));
    $response = rest_do_request($request)->get_data();
    return json_decode($response['result']['content'][0]['text'] ?? 'null', true, 512, JSON_THROW_ON_ERROR);
}
function fixture_cron($core) {
    $child = proc_open(array(PHP_BINARY, $core . '/wp-cron.php'), array(), $pipes);
    fixture_require(is_resource($child) && proc_close($child) === 0, 'WordPress cron process failed');
}
function fixture_check_titles($ids, $expected, $phase) {
    global $wpdb;
    foreach ($ids as $index => $id) {
        $actual = $wpdb->get_var($wpdb->prepare("SELECT post_title FROM {$wpdb->posts} WHERE ID=%d", $id));
        fixture_require($wpdb->last_error === '', "$phase title readback failed");
        $role = $index === 0 ? 'target' : 'survivor';
        fixture_require($actual === $expected[$index], "$phase $role title: " . wp_json_encode($actual));
    }
}
$case = $argv[1] ?? 'UPDATE';
fixture_require(in_array($case, array('UPDATE', 'DELETE'), true), 'Unknown fixture case');
$before = array('CTE target', 'CTE survivor');
$ids = array();
foreach ($before as $title) {
    $id = wp_insert_post(array('post_title'=>$title, 'post_status'=>'draft'), true);
    fixture_require(is_int($id) && $id > 0, 'Draft creation failed');
    $ids[] = $id;
}
$sql = "WITH chosen AS (SELECT {$ids[0]} AS id) UPDATE {prefix}posts SET post_title=CONCAT(post_title,'!') WHERE ID IN (SELECT id FROM chosen)";
if ($case === 'DELETE') {
    $sql = "WITH chosen AS (SELECT {$ids[0]} AS id) DELETE FROM {prefix}posts WHERE ID IN (SELECT id FROM chosen)";
}
$args = array('command'=>'db query "' . $sql . '"', 'confirm_write'=>true, 'detach'=>true);
$gate = fixture_call('cli_run', $args, $token);
$operation = $gate['data']['approval_id'] ?? '';
fixture_require(($gate['code'] ?? '') === 'approval_required' && preg_match('/^[a-f0-9]{48}$/D', $operation), 'Exact approval missing');
fixture_require(UWNext_Admin::approve($operation, $admin->ID), 'Approval failed');
$args['approval_id'] = $operation;
$queued = fixture_call('cli_run', $args, $token);
fixture_require(($queued['status'] ?? '') === 'queued', 'Operation did not queue cleanly');
fixture_check_titles($ids, $before, 'queued');
$due = wp_next_scheduled('uwnext_job', array($operation));
fixture_require($due !== false && $due <= time() + 10, 'Expected a scheduled worker');
sleep(max(0, $due - time()));
fixture_cron($core);
$poll = array('operation_id'=>$operation);
$receipt = fixture_call('operation_receipt', $poll, $token);
$statuses = array_count_values(array_column($receipt, 'status'));
fixture_require(($statuses['queued'] ?? 0) === 1 && ($statuses['completed'] ?? 0) === 1, 'Expected one queued and one completed event');
$after = array($case === 'DELETE' ? null : 'CTE target!', 'CTE survivor');
fixture_check_titles($ids, $after, 'completed');
// The cron child invalidates its own options cache. Inspect the durable claim directly.
$job_count = $wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM {$wpdb->options} WHERE option_name=%s", UWNext_Store::key('job', $operation)));
fixture_require((string)$job_count === '0', 'Expected zero durable job rows, saw ' . wp_json_encode($job_count));
fixture_cron($core);
fixture_check_titles($ids, $after, 'repeat cron');
fixture_require(fixture_call('operation_receipt', $poll, $token) === $receipt, 'Repeated cron changed rows or receipt');
echo "PASS detached CTE $case, survivor, scoped receipt and repeat cron\n";

if ($case === 'UPDATE') {
    // Start with a fresh WordPress options cache, independent drafts and a new grant.
    $child = proc_open(array(PHP_BINARY, __FILE__, 'DELETE'), array(), $pipes);
    fixture_require(is_resource($child) && proc_close($child) === 0, 'Detached DELETE fixture failed');
}
