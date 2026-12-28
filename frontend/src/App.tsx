
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import BorrowingPage from "./pages/Borrowing";
import NotFound from "./pages/NotFound";

import type { Book, Borrowing } from "./types";

import { getBooks } from "./services/bookService";
import { getBorrowings } from "./services/borrowingService";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [booksData, borrowingsData] = await Promise.all([
          getBooks(),
          getBorrowings(),
        ]);

        setBooks(booksData);
        setBorrowings(borrowingsData);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to connect to the backend.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [reloadKey]);

  const handleRetry = () => {
    setReloadKey((previous) => previous + 1);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="flex">
          <Sidebar />

          <main className="flex-1 p-6">
            {isLoading ? (
              <div className="text-center py-10">
                <p className="text-gray-600">
                  Loading library data...
                </p>
              </div>
            ) : error ? (
              <div className="bg-white border rounded-md p-6">
                <h2 className="text-xl font-semibold text-red-600">
                  Connection Error
                </h2>

                <p className="text-gray-600 mt-2">
                  {error}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Make sure Apache and MySQL are running in XAMPP.
                </p>

                <button
                  onClick={handleRetry}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md mt-4"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <Routes>
                <Route
                  path="/"
                  element={
                    <Dashboard
                      books={books}
                      borrowings={borrowings}
                    />
                  }
                />

                <Route
                  path="/books"
                  element={
                    <Books
                      books={books}
                      setBooks={setBooks}
                      borrowings={borrowings}
                    />
                  }
                />

                <Route
                  path="/add-book"
                  element={
                    <AddBook
                      books={books}
                      setBooks={setBooks}
                    />
                  }
                />

                <Route
                  path="/borrowing"
                  element={
                    <BorrowingPage
                      books={books}
                      setBooks={setBooks}
                      borrowings={borrowings}
                      setBorrowings={setBorrowings}
                    />
                  }
                />

                <Route path="*" element={<NotFound />} />
              </Routes>
            )}
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
