import type { Book, Borrowing } from "../types";
import { getLocalDateString } from "../utils/date";

interface Props {
  books: Book[];
  borrowings: Borrowing[];
  onReturn: (borrowing: Borrowing) => void;
  onDelete: (borrowing: Borrowing) => void;
}

function BorrowingTable({ books, borrowings, onReturn, onDelete }: Props) {
  const today = getLocalDateString();

  return (
    <div className="bg-white border rounded-md overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Borrowing ID</th>
            <th className="p-3">Book ID</th>
            <th className="p-3">Book Title</th>
            <th className="p-3">Borrower</th>
            <th className="p-3">Borrow Date</th>
            <th className="p-3">Expected Return</th>
            <th className="p-3">Actual Return</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {borrowings.map((item) => {
            const book = books.find((b) => b.id === item.bookId);
            const overdue = item.status !== "Returned" && item.returnDate < today;
            const status = overdue ? "Overdue" : item.status;

            return (
              <tr key={item.id} className="border-t">
                <td className="p-3">{item.id}</td>
                <td className="p-3">{item.bookId}</td>
                <td className="p-3">{item.bookTitle || book?.title || "Book not found"}</td>
                <td className="p-3">{item.borrowerName}</td>
                <td className="p-3">{item.borrowDate}</td>
                <td className="p-3">{item.returnDate}</td>
                <td className="p-3">{item.actualReturnDate || "-"}</td>
                <td className="p-3">
                  <span className={status === "Returned" ? "text-green-600" : status === "Overdue" ? "text-red-600" : "text-orange-600"}>
                    {status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    {item.status !== "Returned" && (
                      <button onClick={() => onReturn(item)} className="text-green-600 hover:underline">
                        Return
                      </button>
                    )}
                    <button onClick={() => onDelete(item)} className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
          {borrowings.length === 0 && (
            <tr>
              <td colSpan={9} className="p-5 text-center text-gray-500">No borrowing records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowingTable;
