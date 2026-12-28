<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    sendResponse(false, "Method not allowed.", null, 405);
}

try {
    // Calculate overdue status when reading instead of modifying data during a GET request.
    $sql = "SELECT
                b.id,
                b.book_id,
                books.title AS book_title,
                b.borrower_name,
                b.borrower_id,
                b.borrow_date,
                b.return_date,
                b.actual_return_date,
                CASE
                    WHEN b.status <> 'Returned' AND b.return_date < CURDATE()
                    THEN 'Overdue'
                    ELSE b.status
                END AS status,
                b.created_at
            FROM borrowings b
            INNER JOIN books ON b.book_id = books.id
            ORDER BY b.created_at DESC";

    $stmt = $pdo->query($sql);
    $records = $stmt->fetchAll();

    foreach ($records as &$record) {
        $record["id"] = (int)$record["id"];
        $record["book_id"] = (int)$record["book_id"];
    }
    unset($record);

    sendResponse(true, "Borrowing records retrieved successfully.", $records);
} catch (PDOException $e) {
    sendResponse(false, "Failed to retrieve borrowing records.", null, 500);
}
