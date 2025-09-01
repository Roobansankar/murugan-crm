<?php
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
 header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
  header("Access-Control-Allow-Origin: *");
    http_response_code(200);
    exit;
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db.php");

try {
    // ✅ Fetch all retail orders
    $ordersStmt = $pdo->prepare("SELECT * FROM retail_orders ORDER BY id DESC");
    $ordersStmt->execute();
    $orders = $ordersStmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($orders as &$order) {
        // ✅ Fetch items for each order (match save.php column names)
        $cartStmt = $pdo->prepare("
            SELECT product_id, product_name, price, quantity 
            FROM retail_order_items 
            WHERE order_id = ?
        ");
        $cartStmt->execute([$order['id']]);
        $order['cart'] = $cartStmt->fetchAll(PDO::FETCH_ASSOC);
    }

    echo json_encode($orders);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Failed to fetch retail orders',
        'error' => $e->getMessage()
    ]);
}
