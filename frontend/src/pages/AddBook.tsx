
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import type { Book } from "../types";

import { createBook, getBooks } from "../services/bookService";

interface Props {
  books: Book[];
  setBooks: (books: Book[]) => void;
}

function AddBook({ books, setBooks }: Props) {
  const navigate = useNavigate();

  const handleSave = async (newBook: Book) => {
    const isbnExists = books.some(
      (book) => book.isbn === newBook.isbn
    );

    if (isbnExists) {
      alert("A book with this ISBN already exists.");
      return;
    }

    try {
      await createBook(newBook);

      const updatedBooks = await getBooks();
      setBooks(updatedBooks);

      alert("Book added successfully!");
      navigate("/books");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to add book."
      );
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-5">
        Add New Book
      </h2>

      <BookForm onSave={handleSave} />
    </div>
  );
}

export default AddBook;
