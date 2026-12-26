
import { useState } from "react";
import type { Book, Borrowing } from "../types";
import BorrowingForm from "../components/BorrowingForm";
import BorrowingTable from "../components/BorrowingTable";
import Toast from "../components/Toast";

interface BorrowingProps {
  books: Book[];
  setBooks: (books: Book[]) => void;
  borrowings: Borrowing[];
  setBorrowings: (borrowings: Borrowing[]) => void;
}

function BorrowingPage({
  books,
  setBooks,
  borrowings,
  setBorrowings,
}: BorrowingProps) {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "warning";
  } | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" | "warning"
  ) => {
    setToast({ message, type });
  };

  const today = new Date().toISOString().split("T")[0];

  const updatedBorrowings = borrowings.map((item) => {
    if (item.status !== "Returned" && item.returnDate < today) {
      return { ...item, status: "Overdue" as const };
    }

    if (item.status === "Overdue" && item.returnDate >= today) {
      return { ...item, status: "Borrowed" as const };
    }

    return item;
  });

  const handleBorrow = (borrowing: Borrowing) => {
    const book = books.find(
      (item) => item.id === borrowing.bookId
    );

    if (!book || book.availableCopies < 1) {
      showToast("This book is not available.", "error");
      return;
    }

    setBorrowings([...updatedBorrowings, borrowing]);

    setBooks(
      books.map((item) =>
        item.id === borrowing.bookId
          ? {
              ...item,
              availableCopies: item.availableCopies - 1,
            }
          : item
      )
    );

    showToast("Book borrowed successfully!", "success");
  };

  const handleReturn = (borrowing: Borrowing) => {
    if (borrowing.status === "Returned") return;

    const actualReturnDate = new Date()
      .toISOString()
      .split("T")[0];

    setBorrowings(
      updatedBorrowings.map((item) =>
        item.id === borrowing.id
          ? {
              ...item,
              status: "Returned",
              actualReturnDate,
            }
          : item
      )
    );

    setBooks(
      books.map((book) =>
        book.id === borrowing.bookId
          ? {
              ...book,
              availableCopies: book.availableCopies + 1,
            }
          : book
      )
    );

    showToast("Book returned successfully!", "success");
  };

  return (
    <div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <h2 className="mb-5 text-2xl font-semibold">
        Borrowing Management
      </h2>

      <BorrowingForm books={books} onBorrow={handleBorrow} />

      <BorrowingTable
        books={books}
        borrowings={updatedBorrowings}
        onReturn={handleReturn}
      />
    </div>
  );
}

export default BorrowingPage;
