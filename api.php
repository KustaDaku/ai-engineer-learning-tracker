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
        start_date DATE NOT NULL DEFAULT '2026-12-10',
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'user',
        must_change_password TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $columns = $pdo->query('SHOW COLUMNS FROM users')->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('start_date', $columns, true)) $pdo->exec("ALTER TABLE users ADD COLUMN start_date DATE NOT NULL DEFAULT '2026-12-10'");
    if (!in_array('role', $columns, true)) $pdo->exec("ALTER TABLE users ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'user'");
    if (!in_array('must_change_password', $columns, true)) $pdo->exec('ALTER TABLE users ADD COLUMN must_change_password TINYINT(1) NOT NULL DEFAULT 0');
    $pdo->exec("CREATE TABLE IF NOT EXISTS user_progress (
        user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
        progress_json LONGTEXT NOT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_user_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $admin = $pdo->prepare('SELECT id, role FROM users WHERE email = ?');
    $admin->execute(['admin@gmail.com']);
    $existingAdmin = $admin->fetch();
    $initialAdminPassword = ADMIN_INITIAL_PASSWORD;
    if (!$existingAdmin) {
        if (strlen($initialAdminPassword) < 12) {
            respond(['error' => 'Set ADMIN_INITIAL_PASSWORD in config.local.php (at least 12 characters) before first setup.'], 500);
        }
        $seed = $pdo->prepare('INSERT INTO users (name, email, password_hash, role, must_change_password) VALUES (?, ?, ?, ?, 1)');
        $seed->execute(['Administrator', 'admin@gmail.com', password_hash($initialAdminPassword, PASSWORD_DEFAULT), 'admin']);
    } elseif ($existingAdmin['role'] !== 'admin') {
        if (strlen($initialAdminPassword) < 12) {
            respond(['error' => 'Set ADMIN_INITIAL_PASSWORD in config.local.php (at least 12 characters) to finish administrator setup.'], 500);
        }
        $pdo->prepare("UPDATE users SET name = 'Administrator', role = 'admin', password_hash = ?, must_change_password = 1 WHERE id = ?")->execute([password_hash($initialAdminPassword, PASSWORD_DEFAULT), $existingAdmin['id']]);
    }
    return $pdo;
}

function current_user(): ?array
{
    if (empty($_SESSION['user_id'])) return null;
    $query = db()->prepare('SELECT id, name, email, start_date, role, must_change_password FROM users WHERE id = ?');
    $query->execute([$_SESSION['user_id']]);
    $user = $query->fetch();
    return $user ? ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email'], 'startDate' => $user['start_date'], 'role' => $user['role'], 'mustChangePassword' => (bool)$user['must_change_password']] : null;
}

function valid_start_date(string $date): bool
{
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $date, $parts)) return false;
    $year = (int)$parts[1];
    return $year >= 1900 && $year <= 9999 && checkdate((int)$parts[2], (int)$parts[3], $year);
}

function require_admin(): array
{
    $user = current_user();
    if (!$user) respond(['error' => 'Please log in to continue.'], 401);
    if ($user['mustChangePassword']) respond(['error' => 'Change your password before using the admin area.'], 403);
    if ($user['role'] !== 'admin') respond(['error' => 'Administrator access is required.'], 403);
    return $user;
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
    // Run schema migrations and create the bootstrap administrator before login checks.
    db();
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
        $startDate = (string)($data['start_date'] ?? '2026-12-10');
        if ($name === '' || mb_strlen($name) > 80) respond(['error' => 'Enter a name up to 80 characters.'], 422);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) respond(['error' => 'Enter a valid email address.'], 422);
        if ($email === 'admin@gmail.com') respond(['error' => 'That email address is reserved for the administrator.'], 409);
        if (!valid_start_date($startDate)) respond(['error' => 'Choose a valid plan start date.'], 422);
        if (strlen($password) < 8 || strlen($password) > 200) respond(['error' => 'Use a password between 8 and 200 characters.'], 422);
        $insert = db()->prepare('INSERT INTO users (name, email, start_date, password_hash, role, must_change_password) VALUES (?, ?, ?, ?, ?, 0)');
        try { $insert->execute([$name, $email, $startDate, password_hash($password, PASSWORD_DEFAULT), 'user']); }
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
        if ($user['mustChangePassword']) respond(['error' => 'Change your password before saving progress.'], 403);
        $data = request_data();
        if (!isset($data['progress']) || !is_array($data['progress'])) respond(['error' => 'Progress data is missing or invalid.'], 422);
        $save = db()->prepare('INSERT INTO user_progress (user_id, progress_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE progress_json = VALUES(progress_json)');
        $save->execute([$user['id'], json_encode($data['progress'], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE)]);
        respond(['saved' => true]);
    }

    if ($action === 'change-password' && $method === 'POST') {
        $user = current_user();
        if (!$user) respond(['error' => 'Please log in again.'], 401);
        $data = request_data();
        $newPassword = (string)($data['new_password'] ?? '');
        if (strlen($newPassword) < 8 || strlen($newPassword) > 200) respond(['error' => 'Use a password between 8 and 200 characters.'], 422);
        $query = db()->prepare('SELECT password_hash, must_change_password FROM users WHERE id = ?');
        $query->execute([$user['id']]);
        $account = $query->fetch();
        if (!$account['must_change_password'] && !password_verify((string)($data['current_password'] ?? ''), $account['password_hash'])) respond(['error' => 'Your current password is incorrect.'], 401);
        db()->prepare('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?')->execute([password_hash($newPassword, PASSWORD_DEFAULT), $user['id']]);
        respond(['user' => current_user()]);
    }

    if ($action === 'update-start-date' && $method === 'POST') {
        $user = current_user();
        if (!$user) respond(['error' => 'Please log in to update your plan.'], 401);
        if ($user['mustChangePassword']) respond(['error' => 'Change your password before updating your plan.'], 403);
        $data = request_data();
        $startDate = (string)($data['start_date'] ?? '');
        if (!valid_start_date($startDate)) respond(['error' => 'Choose a valid plan start date.'], 422);
        if (isset($data['progress']) && !is_array($data['progress'])) respond(['error' => 'Progress data is invalid.'], 422);
        $pdo = db();
        $pdo->beginTransaction();
        try {
            $pdo->prepare('UPDATE users SET start_date = ? WHERE id = ?')->execute([$startDate, $user['id']]);
            if (isset($data['progress'])) {
                $save = $pdo->prepare('INSERT INTO user_progress (user_id, progress_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE progress_json = VALUES(progress_json)');
                $save->execute([$user['id'], json_encode($data['progress'], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE)]);
            }
            $pdo->commit();
        } catch (Throwable $problem) {
            $pdo->rollBack();
            throw $problem;
        }
        respond(['user' => current_user()]);
    }

    if ($action === 'admin-users' && $method === 'GET') {
        require_admin();
        $rows = db()->query("SELECT u.id, u.name, u.email, u.start_date, u.role, u.created_at, p.progress_json, p.updated_at FROM users u LEFT JOIN user_progress p ON p.user_id = u.id WHERE u.role = 'user' ORDER BY u.created_at DESC")->fetchAll();
        $users = array_map(static function (array $row): array {
            $progress = json_decode($row['progress_json'] ?? '', true);
            return ['id' => (int)$row['id'], 'name' => $row['name'], 'email' => $row['email'], 'startDate' => $row['start_date'], 'createdAt' => $row['created_at'], 'updatedAt' => $row['updated_at'], 'progress' => is_array($progress) ? $progress : null];
        }, $rows);
        respond(['users' => $users]);
    }

    if ($action === 'admin-create-user' && $method === 'POST') {
        require_admin();
        $data = request_data();
        $name = trim((string)($data['name'] ?? ''));
        $email = strtolower(trim((string)($data['email'] ?? '')));
        $password = (string)($data['password'] ?? '');
        $startDate = (string)($data['start_date'] ?? '2026-12-10');
        if ($name === '' || mb_strlen($name) > 80) respond(['error' => 'Enter a name up to 80 characters.'], 422);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) respond(['error' => 'Enter a valid email address.'], 422);
        if ($email === 'admin@gmail.com') respond(['error' => 'That email address is reserved for the administrator.'], 409);
        if (!valid_start_date($startDate)) respond(['error' => 'Choose a valid plan start date.'], 422);
        if (strlen($password) < 8 || strlen($password) > 200) respond(['error' => 'Use an initial password between 8 and 200 characters.'], 422);
        $create = db()->prepare("INSERT INTO users (name, email, start_date, password_hash, role, must_change_password) VALUES (?, ?, ?, ?, 'user', 1)");
        try { $create->execute([$name, $email, $startDate, password_hash($password, PASSWORD_DEFAULT)]); }
        catch (PDOException $problem) {
            if ($problem->getCode() === '23000') respond(['error' => 'An account already uses that email address.'], 409);
            throw $problem;
        }
        respond(['created' => true], 201);
    }

    if ($action === 'admin-update-password' && $method === 'POST') {
        require_admin();
        $data = request_data();
        $userId = filter_var($data['user_id'] ?? null, FILTER_VALIDATE_INT);
        $newPassword = (string)($data['new_password'] ?? '');
        if (!$userId) respond(['error' => 'Choose a valid user account.'], 422);
        if (strlen($newPassword) < 8 || strlen($newPassword) > 200) respond(['error' => 'Use a temporary password between 8 and 200 characters.'], 422);
        $update = db()->prepare("UPDATE users SET password_hash = ?, must_change_password = 1 WHERE id = ? AND role = 'user'");
        $update->execute([password_hash($newPassword, PASSWORD_DEFAULT), $userId]);
        if (!$update->rowCount()) respond(['error' => 'That user account was not found.'], 404);
        respond(['updated' => true]);
    }

    if ($action === 'admin-delete-user' && $method === 'POST') {
        require_admin();
        $data = request_data();
        $userId = filter_var($data['user_id'] ?? null, FILTER_VALIDATE_INT);
        if (!$userId) respond(['error' => 'Choose a valid user account.'], 422);
        $delete = db()->prepare("DELETE FROM users WHERE id = ? AND role = 'user'");
        $delete->execute([$userId]);
        if (!$delete->rowCount()) respond(['error' => 'That user account was not found.'], 404);
        respond(['deleted' => true]);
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
