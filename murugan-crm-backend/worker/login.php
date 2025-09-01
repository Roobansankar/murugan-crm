<?php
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

$data = json_decode(file_get_contents("php://input"), true);
$username = $data['username'];
$password = $data['password'];

$stmt = $pdo->prepare("SELECT * FROM workers WHERE username = ?");
$stmt->execute([$username]);
$worker = $stmt->fetch();

if (!$worker || $worker['password'] !== $password) {
    http_response_code(401);
    echo json_encode(["message" => "Invalid credentials"]);
    exit;
}

echo json_encode([
    "token" => "worker_dummy_token",
    "worker" => [
        "id" => $worker['id'],
        "username" => $worker['username']
    ]
]);
