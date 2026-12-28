import { useState } from "react";
import type { Book, Borrowing } from "../types";

interface Props {
  books: Book[];
  borrowings: Borrowing[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

function BookTable({ books, borrowings, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(books.map((book) => book.category)),
  ];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <input
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border rounded-md overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Book ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Author</th>
              <th className="p-3">ISBN</th>
              <th className="p-3">Category</th>
              <th className="p-3">Publisher</th>
              <th className="p-3">Year</th>
              <th className="p-3">Copies</th>
              <th className="p-3">Available</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.map((book) => {
              const hasBorrowingHistory = borrowings.some(
                (item) => item.bookId === book.id
              );

              return (
                <tr key={book.id} className="border-t">
                  <td className="p-3">{book.id}</td>
                  <td className="p-3">{book.title}</td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">{book.isbn}</td>
                  <td className="p-3">{book.category}</td>
                  <td className="p-3">{book.publisher}</td>
                  <td className="p-3">{book.publicationYear}</td>
                  <td className="p-3">{book.quantity}</td>
                  <td className="p-3">{book.availableCopies}</td>

                  <td className="p-3">
                    {book.availableCopies > 0 ? (
                      <span className="text-green-600">Available</span>
                    ) : (
                      <span className="text-red-600">Borrowed</span>
                    )}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(book)}
                        className="text-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          if (hasBorrowingHistory) {
                            alert(
                              "This book has borrowing history and cannot be deleted."
                            );
                            return;
                          }

                          onDelete(book.id);
                        }}
                        className="text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredBooks.length === 0 && (
              <tr>
                <td colSpan={11} className="p-5 text-center text-gray-500">
                  No books found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookTable;