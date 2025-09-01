<?php
// CORS headers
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

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['error' => 'Only DELETE method allowed']);
    exit;
}

// Parse DELETE data from query string
parse_str($_SERVER['QUERY_STRING'], $query);


$id = $query['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid or missing ID']);
    exit;
}


$stmt = $pdo->prepare("DELETE FROM workers WHERE id = ?");
$success = $stmt->execute([$id]);

if ($success) {
    echo json_encode(['message' => 'Worker deleted successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to delete worker']);
}
