
<?php

require_once "config/headers.php";
require_once "config/response.php";

sendResponse(
    true,
    "Library Management API is running.",
    [
        "version" => "1.0.0",
        "endpoints" => [
            "books" => "books/",
            "borrowings" => "borrowings/",
            "dashboard" => "dashboard/"
        ]
    ]
);
