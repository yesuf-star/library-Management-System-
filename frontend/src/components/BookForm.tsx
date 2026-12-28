import { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types";

interface Props {
  initialBook?: Book;
  onSave: (book: Book) => void | Promise<void>;
  onCancel?: () => void;
}

function BookForm({ initialBook, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initialBook?.title || "");
  const [author, setAuthor] = useState(initialBook?.author || "");
  const [isbn, setIsbn] = useState(initialBook?.isbn || "");
  const [category, setCategory] = useState(initialBook?.category || "Programming");
  const [publisher, setPublisher] = useState(initialBook?.publisher || "");
  const [year, setYear] = useState(String(initialBook?.publicationYear || ""));
  const [quantity, setQuantity] = useState(String(initialBook?.quantity || ""));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const copies = Number(quantity);
    const publicationYear = Number(year);
    const currentYear = new Date().getFullYear();

    if (
      !title.trim() || !author.trim() || !isbn.trim() || !publisher.trim() ||
      !Number.isInteger(publicationYear) || publicationYear < 1000 || publicationYear > currentYear ||
      !Number.isInteger(copies) || copies < 1
    ) {
      alert("Please enter valid book information. Check the publication year and number of copies.");
      return;
    }

    const borrowedCopies = initialBook
      ? initialBook.quantity - initialBook.availableCopies
      : 0;

    if (copies < borrowedCopies) {
      alert("Quantity cannot be less than the number of borrowed copies.");
      return;
    }

    const newBook: Book = {
      id: initialBook?.id || 0,
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim(),
      category,
      publisher: publisher.trim(),
      publicationYear,
      quantity: copies,
      availableCopies: copies - borrowedCopies,
    };

    setIsSubmitting(true);
    try {
      await onSave(newBook);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded-md p-5">
      <h2 className="text-lg font-semibold mb-4">{initialBook ? "Edit Book" : "Register New Book"}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required placeholder="Book Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-2 rounded" />
        <input required placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} className="border p-2 rounded" />
        <input required placeholder="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} className="border p-2 rounded" />

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          <option>Programming</option>
          <option>Database</option>
          <option>Networking</option>
          <option>Science</option>
          <option>Mathematics</option>
          <option>Other</option>
        </select>

        <input required placeholder="Publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} className="border p-2 rounded" />
        <input required type="number" min="1000" max={new Date().getFullYear()} step="1" placeholder="Publication Year" value={year} onChange={(e) => setYear(e.target.value)} className="border p-2 rounded" />
        <input required type="number" min="1" step="1" placeholder="Number of Copies" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="border p-2 rounded" />
      </div>

      <div className="flex gap-3 mt-5">
        <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-60">
          {isSubmitting ? "Saving..." : initialBook ? "Update Book" : "Save Book"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isSubmitting} className="bg-gray-200 px-5 py-2 rounded">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
