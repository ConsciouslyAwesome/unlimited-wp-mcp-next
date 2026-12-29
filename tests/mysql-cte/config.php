<?php
if (PHP_SAPI !== 'cli' || getenv('UWNEXT_MYSQL_FIXTURE') !== '1' || glob('/sys/class/net/*') !== array('/sys/class/net/lo')) {
    throw new RuntimeException('Isolated fixture required');
}
define('DB_NAME', 'cte_fixture');
define('DB_USER', 'cte_fixture');
define('DB_PASSWORD', 'synthetic-only');
define('DB_HOST', 'localhost:/fixture/socket/mysql.sock');
$table_prefix = 'cte_';
define('WP_HOME', 'https://fixture.invalid');
define('WP_SITEURL', WP_HOME);
define('WP_HTTP_BLOCK_EXTERNAL', true);
define('DISABLE_WP_CRON', true);
define('AUTOMATIC_UPDATER_DISABLED', true);
$_SERVER['HTTP_HOST'] = 'fixture.invalid';
$_SERVER['HTTPS'] = 'on';
// WordPress imports preinitialized filters when loading its hook API.
$GLOBALS['wp_filter']['pre_wp_mail'][PHP_INT_MAX][] = array('function'=>static function () { return false; }, 'accepted_args'=>0);
$GLOBALS['wp_filter']['pre_http_request'][PHP_INT_MAX][] = array('function'=>static function () {
    return new WP_Error('fixture_offline', 'HTTP disabled in acceptance fixture');
}, 'accepted_args'=>0);
require __DIR__ . '/wp-settings.php';
