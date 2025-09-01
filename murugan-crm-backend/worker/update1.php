<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once("../db.php");

$data = json_decode(file_get_contents("php://input"), true);
$id = $_GET['id'] ?? null;

if (!$id || !isset($data['category'], $data['product'], $data['stock'], $data['price'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing fields or ID']);
    exit;
}

$stmt = $pdo->prepare("UPDATE products SET category = ?, product = ?, stock = ?, price = ?, image = ? WHERE id = ?");
$stmt->execute([
    $data['category'],
    $data['product'],
    $data['stock'],
    $data['price'],
    $data['image'] ?? '', // If image is included
    $id
]);

echo json_encode(['message' => 'Updated successfully']);
