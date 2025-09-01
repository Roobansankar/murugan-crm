<?php
// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
   header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");

    http_response_code(200);
    exit;
}

// Set CORS and response headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

header("Content-Type: application/json");

// Include DB connection
require_once("../db.php");

// Get incoming JSON data
$data = json_decode(file_get_contents("php://input"), true);

// Extract values from input
$username = $data['username'] ?? null;
$password = $data['password'] ?? null;
$photo    = $data['photo'] ?? null;
$phone    = $data['phone'] ?? null;
$address  = $data['address'] ?? null;

// Validate required fields
if (!$username || !$password) {
    http_response_code(400);
    echo json_encode(["message" => "Username and password are required"]);
    exit;
}

// Check for existing username
$stmt = $pdo->prepare("SELECT * FROM workers WHERE username = ?");
$stmt->execute([$username]);
if ($stmt->rowCount() > 0) {
    http_response_code(400);
    echo json_encode(["message" => "Username already exists"]);
    exit;
}

// Generate new unique worker ID (e.g., worker01, worker02)
$stmt = $pdo->query("SELECT id FROM workers ORDER BY created_at ASC");
$workers = $stmt->fetchAll();
$counter = 1;

do {
    $newId = "worker" . str_pad($counter++, 2, "0", STR_PAD_LEFT);
    $exists = false;
    foreach ($workers as $w) {
        if ($w['id'] == $newId) {
            $exists = true;
            break;
        }
    }
} while ($exists);

// Insert into database
$stmt = $pdo->prepare("INSERT INTO workers (id, username, password, phone, address, photo) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->execute([$newId, $username, $password, $phone, $address, $photo]);

// Respond with created worker data
echo json_encode([
    "id" => $newId,
    "username" => $username,
    "phone" => $phone,
    "address" => $address,
    "photo" => $photo
]);
