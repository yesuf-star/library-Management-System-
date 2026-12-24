
import type { Book, Borrowing } from "../types";

function Dashboard() {
  // Sample books
  const books: Book[] = [
    {
      id: 1,
      title: "Introduction to Programming",
      author: "John Smith",
      isbn: "978100000001",
      category: "Programming",
      publisher: "Tech Books",
      publicationYear: 2023,
      quantity: 5,
      availableCopies: 3,
    },
    {
      id: 2,
      title: "Database Management",
      author: "David Brown",
      isbn: "978100000002",
      category: "Database",
      publisher: "Academic Press",
      publicationYear: 2022,
      quantity: 4,
      availableCopies: 2,
    },
    {
      id: 3,
      title: "Web Development",
      author: "James Wilson",
      isbn: "978100000003",
      category: "Programming",
      publisher: "Learning House",
      publicationYear: 2024,
      quantity: 3,
      availableCopies: 3,
    },
  ];

  // Sample borrowing records
  const borrowings: Borrowing[] = [
    {
      id: 1,
      bookId: 1,
      borrowerName: "Abebe Kebede",
      borrowerId: "STU001",
      borrowDate: "2026-12-20",
      returnDate: "2026-12-30",
      status: "Borrowed",
    },
    {
      id: 2,
      bookId: 2,
      borrowerName: "Sara Ahmed",
      borrowerId: "STU002",
      borrowDate: "2026-12-18",
      returnDate: "2026-12-28",
      status: "Borrowed",
    },
  ];

  // Calculate dashboard statistics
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

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800">
        Dashboard
      </h2>

      <p className="text-gray-500 mt-1 mb-6">
        Welcome to the Library Management System.
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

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

      </div>
    </div>
  );
}

export default Dashboard;
