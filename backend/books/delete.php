
<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    sendResponse(false, "Method not allowed.", null, 405);
}

$data = getJsonInput();
$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    sendResponse(false, "Valid book ID is required.", null, 422);
}

try {
    $stmt = $pdo->prepare(
        "SELECT id FROM books WHERE id = ?"
    );
    $stmt->execute([$id]);

    if (!$stmt->fetch()) {
        sendResponse(false, "Book not found.", null, 404);
    }

    $stmt = $pdo->prepare(
        "SELECT COUNT(*) FROM borrowings WHERE book_id = ?"
    );
    $stmt->execute([$id]);

    if ((int)$stmt->fetchColumn() > 0) {
        sendResponse(
            false,
            "This book has borrowing history and cannot be deleted.",
            null,
            409
        );
    }

    $stmt = $pdo->prepare("DELETE FROM books WHERE id = ?");
    $stmt->execute([$id]);

    sendResponse(true, "Book deleted successfully.");

} catch (PDOException $e) {
    sendResponse(false, "Failed to delete book.", null, 500);
}
