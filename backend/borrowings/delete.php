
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

    if ($record["status"] !== "Returned") {
        $stmt = $pdo->prepare(
            "SELECT id FROM books WHERE id = ? FOR UPDATE"
        );
        $stmt->execute([$record["book_id"]]);

        if (!$stmt->fetch()) {
            $pdo->rollBack();
            sendResponse(false, "Related book not found.", null, 404);
        }

        $stmt = $pdo->prepare(
            "UPDATE books
             SET available_copies = available_copies + 1
             WHERE id = ?"
        );
        $stmt->execute([$record["book_id"]]);
    }

    $stmt = $pdo->prepare("DELETE FROM borrowings WHERE id = ?");
    $stmt->execute([$id]);

    $pdo->commit();

    sendResponse(true, "Borrowing record deleted successfully.");

} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    sendResponse(false, "Failed to delete borrowing record.", null, 500);
}
