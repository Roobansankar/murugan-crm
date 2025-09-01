<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
require_once("../db.php");

try {
    $stmt = $pdo->query("SELECT * FROM bills ORDER BY date DESC");
    $bills = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($bills as &$bill) {
        $bill_id = $bill['id'];

        $item_stmt = $pdo->prepare("SELECT product, quantity, price FROM bill_items WHERE bill_id = ?");
        $item_stmt->execute([$bill_id]);
        $bill['items'] = $item_stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    echo json_encode($bills);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch bills']);
}
?>
