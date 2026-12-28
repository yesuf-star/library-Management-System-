
import BorrowingForm from "../components/BorrowingForm";
import BorrowingTable from "../components/BorrowingTable";

import type { Book, Borrowing } from "../types";

import {
  createBorrowing,
  returnBorrowing,
  deleteBorrowing,
  getBorrowings,
} from "../services/borrowingService";

import { getBooks } from "../services/bookService";

interface Props {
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
}: Props) {
  const refreshData = async () => {
    const [updatedBooks, updatedBorrowings] = await Promise.all([
      getBooks(),
      getBorrowings(),
    ]);

    setBooks(updatedBooks);
    setBorrowings(updatedBorrowings);
  };

  const handleBorrow = async (borrowing: Borrowing): Promise<boolean> => {
    const book = books.find(
      (item) => item.id === borrowing.bookId
    );

    if (!book || book.availableCopies < 1) {
      alert("This book is not available.");
      return false;
    }

    try {
      await createBorrowing(borrowing);
      await refreshData();

      alert("Book borrowed successfully!");
      return true;
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to borrow book."
      );
      return false;
    }
  };

  const handleReturn = async (borrowing: Borrowing) => {
    if (borrowing.status === "Returned") return;

    const confirmed = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (!confirmed) return;

    try {
      await returnBorrowing(borrowing.id);
      await refreshData();

      alert("Book returned successfully!");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to return book."
      );
    }
  };

  const handleDelete = async (borrowing: Borrowing) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this borrowing record?"
    );

    if (!confirmed) return;

    try {
      await deleteBorrowing(borrowing.id);
      await refreshData();

      alert("Borrowing record deleted successfully!");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete borrowing record."
      );
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">
        Borrowing Management
      </h2>

      <p className="text-gray-500 mb-6">
        Manage borrowed and returned books.
      </p>

      <BorrowingForm
        books={books}
        onBorrow={handleBorrow}
      />

      <h3 className="text-lg font-semibold mb-4">
        Borrowing Records
      </h3>

      <BorrowingTable
        books={books}
        borrowings={borrowings}
        onReturn={handleReturn}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default BorrowingPage;
