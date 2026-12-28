
import type { Book, Borrowing } from "../types";

interface BorrowingTableProps {
  books: Book[];
  borrowings: Borrowing[];
  onReturn: (borrowing: Borrowing) => void;
}

function BorrowingTable({
  books,
  borrowings,
  onReturn,
}: BorrowingTableProps) {
  return (
    <div className="bg-white border rounded-md overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Book</th>
            <th className="p-3">Borrower</th>
            <th className="p-3">Borrow Date</th>
            <th className="p-3">Return Date</th>
            <th className="p-3">Actual Return</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {borrowings.map((item) => {
            const book = books.find((b) => b.id === item.bookId);

            return (
              <tr key={item.id} className="border-t">
                <td className="p-3">
                  {book ? book.title : "Book not found"}
                </td>

                <td className="p-3">
                  {item.borrowerName}
                  <p className="text-xs text-gray-500">
                    {item.borrowerId}
                  </p>
                </td>

                <td className="p-3">{item.borrowDate}</td>

                <td className="p-3">{item.returnDate}</td>

                <td className="p-3">
                  {item.actualReturnDate || "-"}
                </td>

                <td className="p-3">
                  <span
                    className={
                      item.status === "Returned"
                        ? "text-green-600"
                        : item.status === "Overdue"
                          ? "text-red-600"
                          : "text-orange-600"
                    }
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-3">
                  {item.status === "Borrowed" && (
                    <button
                      onClick={() => onReturn(item)}
                      className="text-green-600 hover:underline"
                    >
                      Return
                    </button>
                  )}
                </td>
              </tr>
            );
          })}

          {borrowings.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className="text-center p-5 text-gray-500"
              >
                No borrowing records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowingTable;
