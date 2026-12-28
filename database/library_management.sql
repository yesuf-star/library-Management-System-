CREATE DATABASE IF NOT EXISTS library_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE library_management;

CREATE TABLE IF NOT EXISTS books (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    publisher VARCHAR(255) NOT NULL,
    publication_year SMALLINT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    available_copies INT UNSIGNED NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_books_isbn (isbn),
    KEY idx_books_title (title),
    KEY idx_books_category (category),
    CONSTRAINT chk_books_quantity CHECK (quantity >= 1),
    CONSTRAINT chk_books_available CHECK (available_copies <= quantity)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS borrowings (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    book_id INT UNSIGNED NOT NULL,
    borrower_name VARCHAR(255) NOT NULL,
    borrower_id VARCHAR(100) NOT NULL,
    borrow_date DATE NOT NULL,
    return_date DATE NOT NULL,
    actual_return_date DATE DEFAULT NULL,
    status ENUM('Borrowed', 'Returned', 'Overdue') NOT NULL DEFAULT 'Borrowed',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_borrowings_book_id (book_id),
    KEY idx_borrowings_status_return_date (status, return_date),
    KEY idx_borrowings_borrower_id (borrower_id),
    CONSTRAINT fk_borrowings_book
      FOREIGN KEY (book_id) REFERENCES books (id)
      ON UPDATE CASCADE
      ON DELETE RESTRICT,
    CONSTRAINT chk_borrowing_dates CHECK (return_date >= borrow_date)
) ENGINE=InnoDB;
