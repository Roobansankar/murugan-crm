<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once("../db.php");

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['category'], $data['product'], $data['stock'], $data['price'], $data['image'])) {
    echo json_encode(["status" => "error", "message" => "Invalid input"]);
    exit;
}

$stmt = $pdo->prepare("INSERT INTO products (category, product,barcode, stock, price, image) VALUES (?, ?, ?, ?, ?)");
$success = $stmt->execute([
    $data['category'],
    $data['product'],
     $data['barcode'],
    $data['stock'],
    $data['price'],
    $data['image'], // base64 string
]);

if ($success) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => "DB insert failed"]);
}
?>
