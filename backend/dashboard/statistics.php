<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    sendResponse(false, "Method not allowed.", null, 405);
}

try {
    $totalBooks = (int)$pdo->query(
        "SELECT COALESCE(SUM(quantity), 0) FROM books"
    )->fetchColumn();

    $availableBooks = (int)$pdo->query(
        "SELECT COALESCE(SUM(available_copies), 0) FROM books"
    )->fetchColumn();

    $borrowedBooks = $totalBooks - $availableBooks;

    $totalBorrowings = (int)$pdo->query(
        "SELECT COUNT(*) FROM borrowings"
    )->fetchColumn();

    $activeBorrowings = (int)$pdo->query(
        "SELECT COUNT(*) FROM borrowings WHERE status <> 'Returned'"
    )->fetchColumn();

    $overdueBorrowings = (int)$pdo->query(
        "SELECT COUNT(*) FROM borrowings
         WHERE status <> 'Returned' AND return_date < CURDATE()"
    )->fetchColumn();

    sendResponse(true, "Dashboard statistics retrieved.", [
        "totalBooks" => $totalBooks,
        "availableBooks" => $availableBooks,
        "borrowedBooks" => $borrowedBooks,
        "totalBorrowings" => $totalBorrowings,
        "activeBorrowings" => $activeBorrowings,
        "overdueBorrowings" => $overdueBorrowings
    ]);
} catch (PDOException $e) {
    sendResponse(false, "Failed to retrieve statistics.", null, 500);
}
