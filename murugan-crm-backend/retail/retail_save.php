<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include_once("../db.php"); // This gives you $pdo

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "No data received"]);
    exit;
}

try {
    // Extract fields
    $invoiceNo = $data["invoiceNo"];
    $customerName = $data["customer"]["name"];
    $customerMobile = $data["customer"]["mobile"];
    $customerAddress = $data["customer"]["address"];
    $subtotal = $data["subtotal"];
    $cgst = $data["cgst"];
    $sgst = $data["sgst"];
    $total = $data["total"];

    // ✅ Convert dates to MySQL format
    $date = date("Y-m-d", strtotime($data["date"]));
    $timestamp = date("Y-m-d H:i:s", strtotime($data["timestamp"])); 

    $cart = $data["cart"];

    // ✅ Insert into retail_orders
    $orderSql = "INSERT INTO retail_orders 
        (invoice_no, customer_name, customer_mobile, customer_address, subtotal, cgst, sgst, total, order_date, created_at) 
        VALUES (:invoice_no, :customer_name, :customer_mobile, :customer_address, :subtotal, :cgst, :sgst, :total, :order_date, :created_at)";

    $stmt = $pdo->prepare($orderSql);
    $stmt->execute([
        ":invoice_no" => $invoiceNo,
        ":customer_name" => $customerName,
        ":customer_mobile" => $customerMobile,
        ":customer_address" => $customerAddress,
        ":subtotal" => $subtotal,
        ":cgst" => $cgst,
        ":sgst" => $sgst,
        ":total" => $total,
        ":order_date" => $date,
        ":created_at" => $timestamp
    ]);

    $orderId = $pdo->lastInsertId();

    // ✅ Insert items
    $itemSql = "INSERT INTO retail_order_items (order_id, product_id, product_name, price, quantity) 
                VALUES (:order_id, :product_id, :product_name, :price, :quantity)";
    $itemStmt = $pdo->prepare($itemSql);

    foreach ($cart as $item) {
        $itemStmt->execute([
            ":order_id" => $orderId,
            ":product_id" => $item["id"],
            ":product_name" => $item["product"],
            ":price" => $item["price"],
            ":quantity" => $item["quantity"]
        ]);
    }

    echo json_encode(["status" => "success", "message" => "Retail order saved successfully"]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
