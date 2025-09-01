<?php
// JWT secret key
$JWT_SECRET = "oigfdfghj98765vbnmnb"; // must match your original .env value

// Function to create a JWT (Header.Payload.Signature)
function createJWT($payload, $secret = null) {
    global $JWT_SECRET;
    if (!$secret) $secret = $JWT_SECRET;

    $header = json_encode(['alg' => 'HS256', 'typ' => 'JWT']);
    $payload = json_encode($payload);

    $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
    $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));

    $signature = hash_hmac('sha256', "$base64UrlHeader.$base64UrlPayload", $secret, true);
    $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

    return "$base64UrlHeader.$base64UrlPayload.$base64UrlSignature";
}

// Function to verify a JWT token
function verifyJWT($token, $secret = null) {
    global $JWT_SECRET;
    if (!$secret) $secret = $JWT_SECRET;

    $parts = explode('.', $token);
    if (count($parts) !== 3) return false;

    [$headerB64, $payloadB64, $signatureB64] = $parts;

    $signatureCheck = hash_hmac('sha256', "$headerB64.$payloadB64", $secret, true);
    $signatureCheckB64 = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signatureCheck));

    if ($signatureCheckB64 !== $signatureB64) return false;

    $payload = json_decode(base64_decode($payloadB64), true);
    return $payload;
}

// Middleware to protect routes
function requireAuth() {
    $headers = getallheaders();
    if (!isset($headers['Authorization'])) {
        http_response_code(401);
        echo json_encode(['message' => 'Authorization header missing']);
        exit;
    }

    $token = str_replace('Bearer ', '', $headers['Authorization']);
    $payload = verifyJWT($token);
    if (!$payload) {
        http_response_code(401);
        echo json_encode(['message' => 'Invalid token']);
        exit;
    }

    // Make payload available globally if needed
    return $payload;
}
