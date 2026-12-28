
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
    sendResponse(false, "Valid borrowing ID is required.", null, 422);
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare(
        "SELECT * FROM borrowings WHERE id = ? FOR UPDATE"
    );
    $stmt->execute([$id]);
    $record = $stmt->fetch();

    if (!$record) {
        $pdo->rollBack();
        sendResponse(false, "Borrowing record not found.", null, 404);
    }

    if ($record["status"] === "Returned") {
        $pdo->rollBack();
        sendResponse(false, "This book has already been returned.", null, 409);
    }

    $stmt = $pdo->prepare(
        "SELECT id FROM books WHERE id = ? FOR UPDATE"
    );
    $stmt->execute([$record["book_id"]]);

    if (!$stmt->fetch()) {
        $pdo->rollBack();
        sendResponse(false, "Related book not found.", null, 404);
    }

    $today = date("Y-m-d");

    $stmt = $pdo->prepare(
        "UPDATE borrowings
         SET status = 'Returned',
             actual_return_date = ?
         WHERE id = ?"
    );
    $stmt->execute([$today, $id]);

    $stmt = $pdo->prepare(
        "UPDATE books
         SET available_copies = available_copies + 1
         WHERE id = ?"
    );
    $stmt->execute([$record["book_id"]]);

    $pdo->commit();

    sendResponse(true, "Book returned successfully.");

} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    sendResponse(false, "Failed to return book.", null, 500);
}
