<?php
// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
   header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, DELETE, PUT, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
   
    http_response_code(200);
    exit;
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

header("Content-Type: application/json");

require_once("../db.php");

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['error' => 'Only PUT method allowed']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$id       = $data['id'] ?? null;
$username = $data['username'] ?? null;
$phone    = $data['phone'] ?? null;
$address  = $data['address'] ?? null;
$photo    = $data['photo'] ?? null;

if (!$id || !$username) {
    http_response_code(400);
    echo json_encode(['error' => 'ID and username are required']);
    exit;
}

if ($photo) {
    // Update everything including photo
    $stmt = $pdo->prepare("UPDATE workers SET username=?, phone=?, address=?, photo=? WHERE id=?");
    $success = $stmt->execute([$username, $phone, $address, $photo, $id]);
} else {
    // Keep existing photo
    $stmt = $pdo->prepare("UPDATE workers SET username=?, phone=?, address=? WHERE id=?");
    $success = $stmt->execute([$username, $phone, $address, $id]);
}

if ($success) {
    echo json_encode(['message' => 'Worker updated successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to update worker']);
}
