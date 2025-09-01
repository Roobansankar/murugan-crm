<?php
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
   header("Access-Control-Allow-Origin: *");
    http_response_code(200);
    exit;
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once("../db.php");

switch ($_SERVER['REQUEST_METHOD']) {
    case 'PUT':
        parse_str($_SERVER['QUERY_STRING'], $query);
        $id = $query['id'] ?? null;

        $data = json_decode(file_get_contents("php://input"), true);

        if (!$id || !isset($data['stock'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing ID or stock']);
            exit;
        }

        $stmt = $pdo->prepare("UPDATE products SET stock = ? WHERE id = ?");
        $success = $stmt->execute([$data['stock'], $id]);

        if ($success) {
            echo json_encode(['message' => 'Stock updated']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Update failed']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}
