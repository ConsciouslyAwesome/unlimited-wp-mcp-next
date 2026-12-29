<?php
define('WP_INSTALLING', true);
require '/fixture/wordpress/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
require_once ABSPATH . 'wp-admin/includes/plugin.php';
wp_install('CTE fixture', 'cte_fixture_admin', 'fixture@example.invalid', false, '', bin2hex(random_bytes(32)));
$result = activate_plugin('unlimited-wp-mcp-next/unlimited-wp-mcp-next.php');
if (is_wp_error($result)) {
    throw new RuntimeException($result->get_error_message());
}
