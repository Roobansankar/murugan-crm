<?php
// Allow cross-origin requests
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Include database connection
require_once("../db.php");

// Check if category is provided
if (!isset($_GET['category']) || empty($_GET['category'])) {
    echo json_encode([
        "status" => "error",
        "message" => "Category name is required"
    ]);
    exit;
}

$category = $_GET['category'];

// Prepare delete statement
$stmt = $pdo->prepare("DELETE FROM products WHERE category = ?");
$success = $stmt->execute([$category]);

if ($success) {
    echo json_encode([
        "status" => "success",
        "message" => "All products in category deleted successfully"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to delete category"
    ]);
}
?>
