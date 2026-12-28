
<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(false, "Method not allowed.", null, 405);
}

$data = getJsonInput();

$required = [
    "title",
    "author",
    "isbn",
    "category",
    "publisher",
    "publication_year",
    "quantity"
];

foreach ($required as $field) {
    if (!isset($data[$field]) || trim((string)$data[$field]) === "") {
        sendResponse(false, "$field is required.", null, 422);
    }
}

$year = filter_var($data["publication_year"], FILTER_VALIDATE_INT);
$quantity = filter_var($data["quantity"], FILTER_VALIDATE_INT);

if (!$year || $year < 1000 || $year > (int)date("Y")) {
    sendResponse(false, "Invalid publication year.", null, 422);
}

if ($quantity === false || $quantity < 1) {
    sendResponse(false, "Quantity must be at least 1.", null, 422);
}

try {
    $sql = "INSERT INTO books
        (title, author, isbn, category, publisher,
         publication_year, quantity, available_copies)
        VALUES
        (:title, :author, :isbn, :category, :publisher,
         :year, :quantity, :available)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":title" => trim($data["title"]),
        ":author" => trim($data["author"]),
        ":isbn" => trim($data["isbn"]),
        ":category" => trim($data["category"]),
        ":publisher" => trim($data["publisher"]),
        ":year" => $year,
        ":quantity" => $quantity,
        ":available" => $quantity
    ]);

    sendResponse(true, "Book created successfully.", [
        "id" => (int)$pdo->lastInsertId()
    ], 201);

} catch (PDOException $e) {
    if ($e->getCode() === "23000") {
        sendResponse(false, "This ISBN already exists.", null, 409);
    }

    sendResponse(false, "Failed to create book.", null, 500);
}
