
import type { Book } from "../types";

interface BookTableProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

function BookTable({ books, onEdit, onDelete }: BookTableProps) {
  return (
    <div className="bg-white border rounded-md overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Author</th>
            <th className="p-3">ISBN</th>
            <th className="p-3">Category</th>
            <th className="p-3">Publisher</th>
            <th className="p-3">Year</th>
            <th className="p-3">Quantity</th>
            <th className="p-3">Available</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="border-t">
              <td className="p-3">{book.title}</td>
              <td className="p-3">{book.author}</td>
              <td className="p-3">{book.isbn}</td>
              <td className="p-3">{book.category}</td>
              <td className="p-3">{book.publisher}</td>
              <td className="p-3">{book.publicationYear}</td>
              <td className="p-3">{book.quantity}</td>
              <td className="p-3">{book.availableCopies}</td>

              <td className="p-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(book)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(book.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {books.length === 0 && (
            <tr>
              <td colSpan={9} className="text-center p-5 text-gray-500">
                No books found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookTable;
