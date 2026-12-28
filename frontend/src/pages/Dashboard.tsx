import { useEffect, useState } from "react";
import type { Book, Borrowing } from "../types";
import { getDashboardStatistics, type DashboardStatistics } from "../services/dashboardService";
import { getLocalDateString } from "../utils/date";

interface DashboardProps {
  books: Book[];
  borrowings: Borrowing[];
}

function Dashboard({ books, borrowings }: DashboardProps) {
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadStatistics = async () => {
      setIsLoading(true);
      setError("");
      try {
        const data = await getDashboardStatistics();
        if (isCurrent) setStatistics(data);
      } catch (loadError) {
        if (isCurrent) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load dashboard statistics.");
        }
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    void loadStatistics();
    return () => { isCurrent = false; };
  }, [books, borrowings, retryKey]);

  const today = getLocalDateString();
  const recentBorrowings = [...borrowings]
    .sort((a, b) => b.borrowDate.localeCompare(a.borrowDate))
    .slice(0, 5);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
      <p className="text-gray-500 mt-1 mb-6">Welcome to the Library Management System.</p>

      {isLoading ? (
        <p className="text-gray-500 py-5">Loading dashboard statistics...</p>
      ) : error ? (
        <div className="bg-white border rounded-md p-5">
          <p className="text-red-600">{error}</p>
          <button onClick={() => setRetryKey((key) => key + 1)} className="bg-blue-600 text-white px-4 py-2 rounded-md mt-3">
            Try Again
          </button>
        </div>
      ) : statistics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Total Copies</h3>
            <p className="text-2xl font-semibold mt-2">{statistics.totalBooks}</p>
          </div>
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Available Copies</h3>
            <p className="text-2xl font-semibold text-green-600 mt-2">{statistics.availableBooks}</p>
          </div>
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Borrowed Copies</h3>
            <p className="text-2xl font-semibold text-orange-600 mt-2">{statistics.borrowedBooks}</p>
          </div>
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Borrowing Records</h3>
            <p className="text-2xl font-semibold mt-2">{statistics.totalBorrowings}</p>
          </div>
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Active Borrowings</h3>
            <p className="text-2xl font-semibold text-orange-600 mt-2">{statistics.activeBorrowings}</p>
          </div>
          <div className="bg-white border rounded-md p-5">
            <h3 className="text-gray-500">Overdue Records</h3>
            <p className="text-2xl font-semibold text-red-600 mt-2">{statistics.overdueBorrowings}</p>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Recent Borrowing Activities</h3>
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
                const book = books.find((b) => b.id === item.bookId);
                const overdue = item.status !== "Returned" && item.returnDate < today;
                const status = overdue ? "Overdue" : item.status;
                return (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">{item.bookTitle || book?.title || "Book not found"}</td>
                    <td className="p-3">{item.borrowerName}</td>
                    <td className="p-3">{item.borrowDate}</td>
                    <td className="p-3">{item.returnDate}</td>
                    <td className="p-3">
                      <span className={status === "Returned" ? "text-green-600" : status === "Overdue" ? "text-red-600" : "text-orange-600"}>{status}</span>
                    </td>
                  </tr>
                );
              })}
              {recentBorrowings.length === 0 && (
                <tr><td colSpan={5} className="text-center p-5 text-gray-500">No borrowing activities yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
