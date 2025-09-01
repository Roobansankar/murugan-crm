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
$requestId = $_GET['id'] ?? null;
$workerId = $data['workerId'];
$items = $data['items'];

if (!$requestId || !$workerId || empty($items)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit;
}

try {
    $pdo->beginTransaction();

    // 1. Create a new bill (type = deduction)
    $stmt = $pdo->prepare("INSERT INTO bills (worker_id, date, total, type) VALUES (?, NOW(), 0, 'deduction')");
    $stmt->execute([$workerId]);
    $billId = $pdo->lastInsertId();

    // 2. Add deduction items with negative quantity
    $itemStmt = $pdo->prepare("INSERT INTO bill_items (bill_id, product, quantity, price) VALUES (?, ?, ?, ?)");
    foreach ($items as $item) {
        $itemStmt->execute([$billId, $item['product'], -1 * $item['requested'], 0]);
    }

    // 3. Update request status to approved
    $pdo->prepare("UPDATE cart_requests SET status = 'approved' WHERE id = ?")->execute([$requestId]);

    $pdo->commit();
    echo json_encode(["message" => "Approved and stock updated"]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(["error" => "Approval failed", "details" => $e->getMessage()]);
}
?>
