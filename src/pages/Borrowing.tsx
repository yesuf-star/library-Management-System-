
import type { Book, Borrowing } from "../types";

import BorrowingForm from "../components/BorrowingForm";
import BorrowingTable from "../components/BorrowingTable";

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
  const handleBorrow = (borrowing: Borrowing) => {
    const book = books.find(
      (item) => item.id === borrowing.bookId
    );

    if (!book || book.availableCopies < 1) {
      alert("This book is not available.");
      return;
    }

    setBorrowings([...borrowings, borrowing]);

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
  };

  const handleReturn = (borrowing: Borrowing) => {
    if (borrowing.status === "Returned") return;

    const today = new Date().toISOString().split("T")[0];

    setBorrowings(
      borrowings.map((item) =>
        item.id === borrowing.id
          ? {
              ...item,
              status: "Returned",
              actualReturnDate: today,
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
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-5">
        Borrowing Management
      </h2>

      <BorrowingForm
        books={books}
        onBorrow={handleBorrow}
      />

      <BorrowingTable
        books={books}
        borrowings={borrowings}
        onReturn={handleReturn}
      />
    </div>
  );
}

export default BorrowingPage;
