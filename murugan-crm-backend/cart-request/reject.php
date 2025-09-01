<?php
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    
    http_response_code(200);
    exit;
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
require_once("../db.php");

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(["error" => "Missing ID"]);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE cart_requests SET status = 'rejected' WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(["message" => "Request rejected"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to reject request"]);
}
?>
