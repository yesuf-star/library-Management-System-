
import { useState } from "react";
import type { Book, Borrowing } from "../types";

import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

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

  const handleSave = (book: Book) => {
    if (editingBook) {
      setBooks(
        books.map((item) =>
          item.id === book.id ? book : item
        )
      );
    } else {
      const duplicateISBN = books.some(
        (item) => item.isbn === book.isbn
      );

      if (duplicateISBN) {
        alert("A book with this ISBN already exists.");
        return;
      }

      setBooks([...books, book]);
    }

    resetForm();
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    const hasActiveBorrowing = borrowings.some(
      (item) =>
        item.bookId === id && item.status === "Borrowed"
    );

    if (hasActiveBorrowing) {
      alert("This book cannot be deleted because it is currently borrowed.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (confirmed) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  const resetForm = () => {
    setEditingBook(null);
    setShowForm(false);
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Books Management
          </h2>

          <p className="text-gray-500 mt-1">
            Manage your library books.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Add Book
        </button>
      </div>

      {showForm && (
        <BookForm
          editingBook={editingBook}
          onSave={handleSave}
          onCancel={resetForm}
        />
      )}

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-md p-2 flex-1"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-md p-2"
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
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Books;
