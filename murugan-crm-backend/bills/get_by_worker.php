<?php
// header("Access-Control-Allow-Origin: *");
// header("Content-Type: application/json");

// require_once("../db.php");

// $workerId = $_GET['worker_id'] ?? null;

// if (!$workerId) {
//     http_response_code(400);
//     echo json_encode(['error' => 'Missing worker_id']);
//     exit;
// }

// try {
//     $stmt = $pdo->prepare("SELECT * FROM bills WHERE worker_id = ? ORDER BY date DESC");
//     $stmt->execute([$workerId]);
//     $bills = $stmt->fetchAll(PDO::FETCH_ASSOC);
//     echo json_encode($bills);
// } catch (Exception $e) {
//     http_response_code(500);
//     echo json_encode(['error' => 'Failed to fetch bills']);
// }
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db.php");

$workerId = $_GET['worker_id'] ?? null;

if (!$workerId) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing worker_id']);
    exit;
}

try {
    // Fetch bills for the worker
    $stmt = $pdo->prepare("SELECT * FROM bills WHERE worker_id = ? ORDER BY date DESC");
    $stmt->execute([$workerId]);
    $bills = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // For each bill, fetch related bill_items
    foreach ($bills as &$bill) {
        $billId = $bill['id'];
        $itemStmt = $pdo->prepare("SELECT * FROM bill_items WHERE bill_id = ?");
        $itemStmt->execute([$billId]);
        $bill['items'] = $itemStmt->fetchAll(PDO::FETCH_ASSOC);
    }

    echo json_encode($bills);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch bills']);
}

?>
