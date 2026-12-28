
import { useState } from "react";
import type { Book, Borrowing } from "../types";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";
import Toast from "../components/Toast";
import ConfirmDialog from "../components/ConfirmDialog";

interface BooksProps {
  books: Book[];
  setBooks: (books: Book[]) => void;
  borrowings: Borrowing[];
}

function Books({ books, setBooks, borrowings }: BooksProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "warning";
  } | null>(null);

  const [deleteBookId, setDeleteBookId] = useState<number | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" | "warning"
  ) => {
    setToast({ message, type });
  };

  const resetForm = () => {
    setEditingBook(null);
    setShowForm(false);
  };

  const handleSave = (book: Book) => {
    if (editingBook) {
      const duplicateISBN = books.some(
        (item) => item.isbn === book.isbn && item.id !== book.id
      );

      if (duplicateISBN) {
        showToast("A book with this ISBN already exists.", "error");
        return;
      }

      const borrowedCopies =
        editingBook.quantity - editingBook.availableCopies;

      if (book.quantity < borrowedCopies) {
        showToast(
          `You cannot reduce the quantity below ${borrowedCopies} currently borrowed copies.`,
          "error"
        );
        return;
      }

      setBooks(books.map((item) => (item.id === book.id ? book : item)));
      showToast("Book updated successfully!", "success");
    } else {
      const duplicateISBN = books.some(
        (item) => item.isbn === book.isbn
      );

      if (duplicateISBN) {
        showToast("A book with this ISBN already exists.", "error");
        return;
      }

      setBooks([...books, book]);
      showToast("New book added successfully!", "success");
    }

    resetForm();
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleDelete = () => {
    if (deleteBookId === null) return;

    const hasActiveBorrowing = borrowings.some(
      (item) =>
        item.bookId === deleteBookId && item.status !== "Returned"
    );

    if (hasActiveBorrowing) {
      showToast(
        "This book cannot be deleted because it has an active borrowing record.",
        "error"
      );
      setDeleteBookId(null);
      return;
    }

    setBooks(books.filter((book) => book.id !== deleteBookId));
    setDeleteBookId(null);
    showToast("Book deleted successfully!", "success");
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    ...new Set(books.map((book) => book.category)),
  ];

  return (
    <div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {deleteBookId !== null && (
        <ConfirmDialog
          title="Delete Book?"
          message="Are you sure you want to delete this book? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setDeleteBookId(null)}
        />
      )}

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Books Management</h2>
          <p className="mt-1 text-gray-500">
            Manage your library books.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Add Book
        </button>
      </div>

      {showForm && (
        <BookForm
          editingBook={editingBook}
          onSave={handleSave}
          onCancel={resetForm}
        />
      )}

      <div className="mb-5 flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border p-2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border p-2"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <BookTable
        books={filteredBooks}
        onEdit={handleEdit}
        onDelete={setDeleteBookId}
      />
    </div>
  );
}

export default Books;
