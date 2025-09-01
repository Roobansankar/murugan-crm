<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include_once("../db.php"); // gives $pdo

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["order_id"])) {
    echo json_encode(["status" => "error", "message" => "Order ID required"]);
    exit;
}

$orderId = intval($data["order_id"]);

try {
    // ✅ First delete items
    $stmtItems = $pdo->prepare("DELETE FROM retail_order_items WHERE order_id = :order_id");
    $stmtItems->execute([":order_id" => $orderId]);

    // ✅ Then delete order
    $stmtOrder = $pdo->prepare("DELETE FROM retail_orders WHERE id = :order_id");
    $stmtOrder->execute([":order_id" => $orderId]);

    echo json_encode(["status" => "success", "message" => "Order deleted successfully"]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
