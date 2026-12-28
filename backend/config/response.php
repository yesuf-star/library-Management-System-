<?php

function sendResponse($success, $message, $data = null, $statusCode = 200)
{
    http_response_code($statusCode);
    header("Content-Type: application/json; charset=UTF-8");

    $json = json_encode([
        "success" => $success,
        "message" => $message,
        "data" => $data
    ]);

    if ($json === false) {
        http_response_code(500);
        echo '{"success":false,"message":"Failed to encode server response.","data":null}';
        exit;
    }

    echo $json;
    exit;
}

function getJsonInput()
{
    $input = json_decode(file_get_contents("php://input"), true);

    if (!is_array($input)) {
        sendResponse(false, "Invalid JSON input.", null, 400);
    }

    return $input;
}
