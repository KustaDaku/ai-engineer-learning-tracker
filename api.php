<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $secure,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

function respond(array $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function request_data(): array
{
    $raw = file_get_contents('php://input');
    if (strlen($raw) > 2_000_000) respond(['error' => 'The submitted data is too large.'], 413);
    $data = json_decode($raw ?: '{}', true);
    if (!is_array($data)) respond(['error' => 'The request could not be read.'], 400);
    return $data;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;

    $server = new PDO('mysql:host=' . DB_HOST . ';charset=utf8mb4', DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $database = str_replace('`', '``', DB_NAME);
    $server->exec("CREATE DATABASE IF NOT EXISTS `$database` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo = new PDO('mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(80) NOT NULL,
        email VARCHAR(190) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $pdo->exec("CREATE TABLE IF NOT EXISTS user_progress (
        user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
        progress_json LONGTEXT NOT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_user_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    return $pdo;
}

function current_user(): ?array
{
    if (empty($_SESSION['user_id'])) return null;
    $query = db()->prepare('SELECT id, name, email FROM users WHERE id = ?');
    $query->execute([$_SESSION['user_id']]);
    $user = $query->fetch();
    return $user ? ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email']] : null;
}

function load_progress(int $userId): ?array
{
    $query = db()->prepare('SELECT progress_json FROM user_progress WHERE user_id = ?');
    $query->execute([$userId]);
    $row = $query->fetch();
    if (!$row) return null;
    $progress = json_decode($row['progress_json'], true);
    return is_array($progress) ? $progress : null;
}

try {
    $action = $_GET['action'] ?? '';
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($action === 'me' && $method === 'GET') {
        $user = current_user();
        respond(['user' => $user, 'progress' => $user ? load_progress($user['id']) : null]);
    }

    if ($action === 'register' && $method === 'POST') {
        $data = request_data();
        $name = trim((string)($data['name'] ?? ''));
        $email = strtolower(trim((string)($data['email'] ?? '')));
        $password = (string)($data['password'] ?? '');
        if ($name === '' || mb_strlen($name) > 80) respond(['error' => 'Enter a name up to 80 characters.'], 422);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) respond(['error' => 'Enter a valid email address.'], 422);
        if (strlen($password) < 8 || strlen($password) > 200) respond(['error' => 'Use a password between 8 and 200 characters.'], 422);
        $insert = db()->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
        try { $insert->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT)]); }
        catch (PDOException $problem) {
            if ($problem->getCode() === '23000') respond(['error' => 'An account already uses that email address. Try logging in instead.'], 409);
            throw $problem;
        }
        session_regenerate_id(true);
        $_SESSION['user_id'] = (int)db()->lastInsertId();
        respond(['user' => current_user(), 'progress' => null], 201);
    }

    if ($action === 'login' && $method === 'POST') {
        $data = request_data();
        $email = strtolower(trim((string)($data['email'] ?? '')));
        $password = (string)($data['password'] ?? '');
        $query = db()->prepare('SELECT id, password_hash FROM users WHERE email = ?');
        $query->execute([$email]);
        $row = $query->fetch();
        if (!$row || !password_verify($password, $row['password_hash'])) respond(['error' => 'The email or password is incorrect.'], 401);
        session_regenerate_id(true);
        $_SESSION['user_id'] = (int)$row['id'];
        $user = current_user();
        respond(['user' => $user, 'progress' => load_progress($user['id'])]);
    }

    if ($action === 'save-progress' && $method === 'POST') {
        $user = current_user();
        if (!$user) respond(['error' => 'Please log in again to save your progress.'], 401);
        $data = request_data();
        if (!isset($data['progress']) || !is_array($data['progress'])) respond(['error' => 'Progress data is missing or invalid.'], 422);
        $save = db()->prepare('INSERT INTO user_progress (user_id, progress_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE progress_json = VALUES(progress_json)');
        $save->execute([$user['id'], json_encode($data['progress'], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE)]);
        respond(['saved' => true]);
    }

    if ($action === 'logout' && $method === 'POST') {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', ['expires' => time() - 42000, 'path' => $params['path'], 'secure' => $params['secure'], 'httponly' => $params['httponly'], 'samesite' => $params['samesite'] ?? 'Lax']);
        }
        session_destroy();
        respond(['loggedOut' => true]);
    }

    respond(['error' => 'That API action was not found.'], 404);
} catch (Throwable $problem) {
    error_log('AI Engineer Tracker API: ' . $problem->getMessage());
    respond(['error' => 'Could not connect to the tracker database. Start MySQL in XAMPP and check the database settings in config.php.'], 503);
}
