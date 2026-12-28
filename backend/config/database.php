<?php

date_default_timezone_set("Africa/Addis_Ababa");

$host = "localhost";
$dbname = "library_management";
$username = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );

    // Keep MySQL date functions aligned with the application's Ethiopia timezone.
    $pdo->exec("SET time_zone = '+03:00'");
} catch (PDOException $e) {
    http_response_code(500);
    header("Content-Type: application/json; charset=UTF-8");

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed.",
        "data" => null
    ]);
    exit;
}
