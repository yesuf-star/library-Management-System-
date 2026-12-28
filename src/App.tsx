
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BorrowingPage from "./pages/Borrowing";

import type { Book, Borrowing } from "./types";

function App() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "Introduction to Programming",
      author: "John Smith",
      isbn: "978100000001",
      category: "Programming",
      publisher: "Tech Books",
      publicationYear: 2023,
      quantity: 5,
      availableCopies: 5,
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
      availableCopies: 4,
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
  ]);

  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="flex">
          <Sidebar />

          <main className="flex-1 p-6">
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
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
