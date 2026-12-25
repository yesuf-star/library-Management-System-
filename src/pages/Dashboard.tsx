
import type { Book, Borrowing } from "../types";

interface DashboardProps {
  books: Book[];
  borrowings: Borrowing[];
}

function Dashboard({ books, borrowings }: DashboardProps) {
  const today = new Date().toISOString().split("T")[0];

  const totalBooks = books.reduce(
    (total, book) => total + book.quantity,
    0
  );

  const availableBooks = books.reduce(
    (total, book) => total + book.availableCopies,
    0
  );

  const borrowedBooks = totalBooks - availableBooks;

  const totalBorrowings = borrowings.length;

  const overdueBorrowings = borrowings.filter(
    (item) =>
      item.status !== "Returned" && item.returnDate < today
  );

  const recentBorrowings = [...borrowings]
    .sort(
      (a, b) =>
        new Date(b.borrowDate).getTime() -
        new Date(a.borrowDate).getTime()
    )
    .slice(0, 5);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800">
        Dashboard
      </h2>

      <p className="text-gray-500 mt-1 mb-6">
        Welcome to the Library Management System.
      </p>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border rounded-md p-5">
          <h3 className="text-gray-500">Total Books</h3>
          <p className="text-2xl font-semibold mt-2">
            {totalBooks}
          </p>
        </div>

        <div className="bg-white border rounded-md p-5">
          <h3 className="text-gray-500">Available Books</h3>
          <p className="text-2xl font-semibold text-green-600 mt-2">
            {availableBooks}
          </p>
        </div>

        <div className="bg-white border rounded-md p-5">
          <h3 className="text-gray-500">Borrowed Books</h3>
          <p className="text-2xl font-semibold text-orange-600 mt-2">
            {borrowedBooks}
          </p>
        </div>

        <div className="bg-white border rounded-md p-5">
          <h3 className="text-gray-500">Borrowing Records</h3>
          <p className="text-2xl font-semibold mt-2">
            {totalBorrowings}
          </p>
        </div>

        <div className="bg-white border rounded-md p-5">
          <h3 className="text-gray-500">Overdue Records</h3>
          <p className="text-2xl font-semibold text-red-600 mt-2">
            {overdueBorrowings.length}
          </p>
        </div>
      </div>

      {/* Recent Borrowing Activities */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">
          Recent Borrowing Activities
        </h3>

        <div className="bg-white border rounded-md overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Book</th>
                <th className="p-3">Borrower</th>
                <th className="p-3">Borrow Date</th>
                <th className="p-3">Return Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentBorrowings.map((item) => {
                const book = books.find(
                  (b) => b.id === item.bookId
                );

                const isOverdue =
                  item.status !== "Returned" &&
                  item.returnDate < today;

                const status = isOverdue
                  ? "Overdue"
                  : item.status;

                return (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">
                      {book ? book.title : "Book not found"}
                    </td>

                    <td className="p-3">
                      {item.borrowerName}
                    </td>

                    <td className="p-3">
                      {item.borrowDate}
                    </td>

                    <td className="p-3">
                      {item.returnDate}
                    </td>

                    <td className="p-3">
                      <span
                        className={
                          status === "Returned"
                            ? "text-green-600"
                            : status === "Overdue"
                              ? "text-red-600"
                              : "text-orange-600"
                        }
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {recentBorrowings.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center p-5 text-gray-500"
                  >
                    No borrowing activities yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
