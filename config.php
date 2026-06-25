<?php
// --- CORS HEADERS ---
header("Access-Control-Allow-Origin: *"); // Replace * with your GitHub URL in production
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Max-Age: 86400");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
// --------------------

define('DB_HOST', 'sql310.infinityfree.com');
define('DB_NAME', 'if0_42269344_jenad');
define('DB_USER', 'if0_42269344');
define('DB_PASS', 'uAGmeIZ95Z68BU');

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    die(json_encode(['error' => 'DB failed: ' . $e->getMessage()]));
}
?>