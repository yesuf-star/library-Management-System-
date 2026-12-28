
<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    sendResponse(false, "Method not allowed.", null, 405);
}

$data = getJsonInput();

$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    sendResponse(false, "Valid book ID is required.", null, 422);
}

$fields = [
    "title",
    "author",
    "isbn",
    "category",
    "publisher",
    "publication_year",
    "quantity"
];

foreach ($fields as $field) {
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
    sendResponse(false, "Invalid quantity.", null, 422);
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare(
        "SELECT * FROM books WHERE id = ? FOR UPDATE"
    );
    $stmt->execute([$id]);
    $book = $stmt->fetch();

    if (!$book) {
        $pdo->rollBack();
        sendResponse(false, "Book not found.", null, 404);
    }

    $borrowedCopies = (int)$book["quantity"] -
                      (int)$book["available_copies"];

    if ($quantity < $borrowedCopies) {
        $pdo->rollBack();
        sendResponse(
            false,
            "Quantity cannot be less than the number of borrowed copies.",
            null,
            422
        );
    }

    $availableCopies = $quantity - $borrowedCopies;

    $sql = "UPDATE books SET
        title = :title,
        author = :author,
        isbn = :isbn,
        category = :category,
        publisher = :publisher,
        publication_year = :year,
        quantity = :quantity,
        available_copies = :available
        WHERE id = :id";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":title" => trim($data["title"]),
        ":author" => trim($data["author"]),
        ":isbn" => trim($data["isbn"]),
        ":category" => trim($data["category"]),
        ":publisher" => trim($data["publisher"]),
        ":year" => $year,
        ":quantity" => $quantity,
        ":available" => $availableCopies,
        ":id" => $id
    ]);

    $pdo->commit();

    sendResponse(true, "Book updated successfully.");

} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    if ($e->getCode() === "23000") {
        sendResponse(false, "This ISBN already exists.", null, 409);
    }

    sendResponse(false, "Failed to update book.", null, 500);
}
