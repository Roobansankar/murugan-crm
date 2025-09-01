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
header("Content-Type: application/json");

require_once("../db.php");

$data = json_decode(file_get_contents("php://input"), true);
$workerId = $data['workerId'];
$items = $data['items'];

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare("INSERT INTO cart_requests (worker_id) VALUES (?)");
    $stmt->execute([$workerId]);
    $requestId = $pdo->lastInsertId();

    $itemStmt = $pdo->prepare("INSERT INTO cart_request_items (request_id, product, requested) VALUES (?, ?, ?)");
    foreach ($items as $item) {
        $itemStmt->execute([$requestId, $item['product'], $item['requested']]);
    }

    $pdo->commit();
    echo json_encode(["message" => "Request created"]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(["error" => "Failed to create request", "details" => $e->getMessage()]);
}
?>
