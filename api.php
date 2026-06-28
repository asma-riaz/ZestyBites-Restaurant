<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }

/* ---- DB CONFIG ---- */
define('DB_HOST', 'localhost');
define('DB_NAME', 'zestybites');
define('DB_USER', 'root');       
define('DB_PASS', '');           
define('DB_CHARSET', 'utf8mb4');

/* ---- CONNECT ---- */
function getDB() {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
    $opts = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    return new PDO($dsn, DB_USER, DB_PASS, $opts);
}

function ensureTable(PDO $pdo) {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS reservations (
            id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name        VARCHAR(120)  NOT NULL,
            age         TINYINT       NOT NULL,
            email       VARCHAR(180)  NOT NULL,
            phone       VARCHAR(30)   DEFAULT NULL,
            gender      ENUM('Male','Female') NOT NULL,
            guests      VARCHAR(50)   DEFAULT NULL,
            occasion    VARCHAR(80)   DEFAULT NULL,
            prefs       VARCHAR(255)  DEFAULT NULL,
            msg         TEXT          DEFAULT NULL,
            created_at  DATETIME      DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");
}

/* ---- ROUTER ---- */
$method = $_SERVER['REQUEST_METHOD'];
$body   = json_decode(file_get_contents('php://input'), true) ?? [];
$action = $body['action'] ?? ($_GET['action'] ?? '');

try {
    $pdo = getDB();
    ensureTable($pdo);

    if ($method === 'POST' && $action === 'create') {
        /* INSERT reservation */
        $d = $body['data'];

        $stmt = $pdo->prepare("
            INSERT INTO reservations (name, age, email, phone, gender, guests, occasion, prefs, msg)
            VALUES (:name, :age, :email, :phone, :gender, :guests, :occasion, :prefs, :msg)
        ");

        $stmt->execute([
            ':name'    => substr(trim($d['name']),    0, 120),
            ':age'     => (int) $d['age'],
            ':email'   => substr(trim($d['email']),   0, 180),
            ':phone'   => substr(trim($d['phone']),   0, 30),
            ':gender'  => in_array($d['gender'], ['Male','Female']) ? $d['gender'] : 'Male',
            ':guests'  => substr($d['guests'],   0, 50),
            ':occasion'=> substr($d['occasion'], 0, 80),
            ':prefs'   => is_array($d['prefs']) ? implode(', ', $d['prefs']) : '',
            ':msg'     => $d['msg'] ?? '',
        ]);

        echo json_encode(['success' => true, 'id' => (int) $pdo->lastInsertId()]);

    } elseif ($method === 'GET' && $action === 'list') {
        /* READ all reservations (admin use) */
        $rows = $pdo->query("SELECT * FROM reservations ORDER BY created_at DESC LIMIT 200")->fetchAll();
        echo json_encode(['success' => true, 'data' => $rows]);

    } elseif ($method === 'DELETE' && $action === 'delete') {
        /* DELETE one reservation */
        $id = (int) ($body['id'] ?? 0);
        $stmt = $pdo->prepare("DELETE FROM reservations WHERE id = :id");
        $stmt->execute([':id' => $id]);
        echo json_encode(['success' => true]);

    } else {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Unknown action: ' . htmlspecialchars($action)]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error. Check server logs.']);
    error_log('[ZestyBites] PDO error: ' . $e->getMessage());
}
?>
