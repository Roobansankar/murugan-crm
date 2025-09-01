<?php
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
  
    http_response_code(200);
    exit;
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

header("Content-Type: application/json");

require_once("../db.php");

// Get ID from query string
if (!isset($_GET['id']) || empty($_GET['id'])) {
    echo json_encode(["status" => "error", "message" => "Product ID is required"]);
    exit;
}

// Decode JSON body
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['category'], $data['product'], $data['stock'], $data['price'], $data['image'])) {
    echo json_encode(["status" => "error", "message" => "Invalid input"]);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE products 
        SET category = ?, product = ?, barcode = ?, stock = ?, price = ?, image = ?
        WHERE id = ?");

    $success = $stmt->execute([
        $data['category'],
        $data['product'],
         $data['barcode'],
        $data['stock'],
        $data['price'],
        $data['image'], // base64 string
        $_GET['id']
    ]);

    if ($success) {
        echo json_encode(["status" => "success", "message" => "Product updated successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Product update failed"]);
    }

} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
