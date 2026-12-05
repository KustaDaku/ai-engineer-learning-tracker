<?php
// Safe defaults for XAMPP. Put personal database credentials in config.local.php.
$localConfig = __DIR__ . '/config.local.php';
if (is_file($localConfig)) require $localConfig;

defined('DB_HOST') || define('DB_HOST', '127.0.0.1');
defined('DB_NAME') || define('DB_NAME', 'ai_engineer_tracker');
defined('DB_USER') || define('DB_USER', 'root');
defined('DB_PASS') || define('DB_PASS', '');
defined('ADMIN_INITIAL_PASSWORD') || define('ADMIN_INITIAL_PASSWORD', getenv('AI_TRACKER_ADMIN_PASSWORD') ?: '');
