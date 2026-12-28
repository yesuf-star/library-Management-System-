
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

import type { Book, Borrowing } from "../types";

import {
  updateBook,
  deleteBook,
  getBooks,
} from "../services/bookService";

interface Props {
  books: Book[];
  setBooks: (books: Book[]) => void;
  borrowings: Borrowing[];
}

function Books({ books, setBooks, borrowings }: Props) {
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const navigate = useNavigate();

  const handleEdit = (book: Book) => {
    setEditingBook(book);
  };

  const handleSave = async (updatedBook: Book) => {
    const isbnExists = books.some(
      (book) =>
        book.isbn === updatedBook.isbn &&
        book.id !== updatedBook.id
    );

    if (isbnExists) {
      alert("Another book already uses this ISBN.");
      return;
    }

    try {
      await updateBook(updatedBook);

      const updatedBooks = await getBooks();
      setBooks(updatedBooks);

      setEditingBook(null);
      alert("Book updated successfully!");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to update book."
      );
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmed) return;

    try {
      await deleteBook(id);

      const updatedBooks = await getBooks();
      setBooks(updatedBooks);

      alert("Book deleted successfully!");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete book."
      );
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Books Management
          </h2>

          <p className="text-gray-500">
            Manage all library books.
          </p>
        </div>

        <button
          onClick={() => navigate("/add-book")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Book
        </button>
      </div>

      {editingBook && (
        <div className="mb-6">
          <BookForm
            key={editingBook.id}
            initialBook={editingBook}
            onSave={handleSave}
            onCancel={() => setEditingBook(null)}
          />
        </div>
      )}

      <BookTable
        books={books}
        borrowings={borrowings}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Books;
