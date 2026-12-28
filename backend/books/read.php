
<?php

require_once "../config/headers.php";
require_once "../config/database.php";
require_once "../config/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    sendResponse(false, "Method not allowed.", null, 405);
}

try {
    $search = trim($_GET["search"] ?? "");
    $category = trim($_GET["category"] ?? "");

    $sql = "SELECT * FROM books WHERE 1=1";
    $params = [];

    if ($search !== "") {
        // Native PDO prepares require a unique placeholder for each occurrence.
        $sql .= " AND (title LIKE :title_search OR author LIKE :author_search)";
        $params[":title_search"] = "%$search%";
        $params[":author_search"] = "%$search%";
    }

    if ($category !== "" && $category !== "All") {
        $sql .= " AND category = :category";
        $params[":category"] = $category;
    }

    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    $books = $stmt->fetchAll();

    foreach ($books as &$book) {
        $book["id"] = (int)$book["id"];
        $book["publication_year"] = (int)$book["publication_year"];
        $book["quantity"] = (int)$book["quantity"];
        $book["available_copies"] = (int)$book["available_copies"];
    }

    sendResponse(true, "Books retrieved successfully.", $books);

} catch (PDOException $e) {
    sendResponse(false, "Failed to retrieve books.", null, 500);
}
