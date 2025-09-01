<?php
// Handle preflight (OPTIONS) request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    
    http_response_code(200);
    exit;
}

// Actual response headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

header("Content-Type: application/json");

require_once("../db.php");

// Parse JSON body
$data = json_decode(file_get_contents("php://input"), true);

if (
    !$data ||
    !isset($data['invoiceNo']) ||
    !isset($data['workerId']) ||
    !isset($data['workerName']) ||
    !isset($data['items']) ||
    !is_array($data['items'])
) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid input']);
    exit;
}

$invoiceNo = $data['invoiceNo'];
$workerId = $data['workerId'];
$workerName = $data['workerName'];
$subtotal = $data['subtotal'] ?? 0;
$cgst = $data['cgst'] ?? 0;
$sgst = $data['sgst'] ?? 0;
$cgstAmount = $data['cgstAmount'] ?? 0;
$sgstAmount = $data['sgstAmount'] ?? 0;
$total = $data['total'] ?? 0;
$type = $data['type'] ?? 'usage';

try {
    // Insert bill
    $stmt = $pdo->prepare("INSERT INTO bills 
        (invoice_no, worker_id, worker_name, subtotal, cgst, sgst, cgst_amount, sgst_amount, total, type) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $invoiceNo, $workerId, $workerName,
        $subtotal, $cgst, $sgst, $cgstAmount, $sgstAmount,
        $total, $type
    ]);
    $billId = $pdo->lastInsertId();

    // Items
    $itemStmt = $pdo->prepare("INSERT INTO bill_items (bill_id, product, quantity, price) VALUES (?, ?, ?, ?)");
    foreach ($data['items'] as $item) {
        $itemStmt->execute([$billId, $item['product'], $item['quantity'], $item['price']]);
    }

    echo json_encode(['message' => 'Bill saved', 'billId' => $billId, 'invoiceNo' => $invoiceNo]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save bill']);
}
?>