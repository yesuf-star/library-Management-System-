
<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(false, "Method not allowed.", null, 405);
}

$data = getJsonInput();

$bookId = filter_var($data["book_id"] ?? null, FILTER_VALIDATE_INT);
$borrowerName = trim($data["borrower_name"] ?? "");
$borrowerId = trim($data["borrower_id"] ?? "");
$borrowDate = $data["borrow_date"] ?? "";
$returnDate = $data["return_date"] ?? "";

if (!$bookId || $borrowerName === "" || $borrowerId === "" ||
    $borrowDate === "" || $returnDate === "") {
    sendResponse(false, "All borrowing fields are required.", null, 422);
}

$start = DateTime::createFromFormat("!Y-m-d", $borrowDate);
$end = DateTime::createFromFormat("!Y-m-d", $returnDate);

if (!$start || $start->format("Y-m-d") !== $borrowDate ||
    !$end || $end->format("Y-m-d") !== $returnDate ||
    $returnDate < $borrowDate) {
    sendResponse(false, "Invalid borrowing dates.", null, 422);
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare(
        "SELECT * FROM books WHERE id = ? FOR UPDATE"
    );
    $stmt->execute([$bookId]);
    $book = $stmt->fetch();

    if (!$book) {
        $pdo->rollBack();
        sendResponse(false, "Book not found.", null, 404);
    }

    if ((int)$book["available_copies"] < 1) {
        $pdo->rollBack();
        sendResponse(false, "No available copies of this book.", null, 409);
    }

    $stmt = $pdo->prepare(
        "INSERT INTO borrowings
        (book_id, borrower_name, borrower_id, borrow_date, return_date)
        VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->execute([
        $bookId,
        $borrowerName,
        $borrowerId,
        $borrowDate,
        $returnDate
    ]);

    $stmt = $pdo->prepare(
        "UPDATE books
         SET available_copies = available_copies - 1
         WHERE id = ?"
    );
    $stmt->execute([$bookId]);

    $borrowingId = (int)$pdo->lastInsertId();

    $pdo->commit();

    sendResponse(true, "Book borrowed successfully.", [
        "id" => $borrowingId
    ], 201);

} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    sendResponse(false, "Failed to borrow book.", null, 500);
}
