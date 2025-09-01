<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
require_once("../db.php");

try {
    $requests = [];

    $stmt = $pdo->query("SELECT * FROM cart_requests ORDER BY created_at DESC");
    $cartRequests = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($cartRequests as $request) {
        $itemStmt = $pdo->prepare("SELECT product, requested FROM cart_request_items WHERE request_id = ?");
        $itemStmt->execute([$request['id']]);
        $items = $itemStmt->fetchAll(PDO::FETCH_ASSOC);
        $request['items'] = $items;
        $requests[] = $request;
    }

    echo json_encode($requests);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to fetch requests"]);
}
?>
