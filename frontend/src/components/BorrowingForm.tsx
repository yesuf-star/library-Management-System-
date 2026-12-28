import { useState } from "react";
import type { FormEvent } from "react";
import type { Book, Borrowing } from "../types";

interface BorrowingFormProps {
  books: Book[];
  onBorrow: (borrowing: Borrowing) => Promise<boolean>;
}

function BorrowingForm({ books, onBorrow }: BorrowingFormProps) {
  const [borrowDate, setBorrowDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableBooks = books.filter((book) => book.availableCopies > 0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const borrowing: Borrowing = {
      id: Date.now(),
      bookId: Number(formData.get("bookId")),
      borrowerName: String(formData.get("borrowerName") ?? "").trim(),
      borrowerId: String(formData.get("borrowerId") ?? "").trim(),
      borrowDate: String(formData.get("borrowDate") ?? ""),
      returnDate: String(formData.get("returnDate") ?? ""),
      status: "Borrowed",
    };

    setIsSubmitting(true);
    try {
      const succeeded = await onBorrow(borrowing);
      if (succeeded) {
        form.reset();
        setBorrowDate("");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border p-5 rounded-md mb-6">
      <h3 className="font-semibold mb-4">Borrow a Book</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select required name="bookId" defaultValue="" className="border p-2 rounded-md">
          <option value="" disabled>Select Book</option>
          {availableBooks.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title} ({book.availableCopies} available)
            </option>
          ))}
        </select>

        <input required name="borrowerName" placeholder="Borrower's Name" className="border p-2 rounded-md" />
        <input required name="borrowerId" placeholder="Borrower ID" className="border p-2 rounded-md" />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Borrow Date</label>
          <input
            required
            type="date"
            name="borrowDate"
            value={borrowDate}
            onChange={(e) => setBorrowDate(e.target.value)}
            className="w-full border p-2 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Expected Return Date</label>
          <input
            required
            type="date"
            name="returnDate"
            min={borrowDate || undefined}
            className="w-full border p-2 rounded-md"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={availableBooks.length === 0 || isSubmitting}
        className="bg-blue-600 text-white px-5 py-2 rounded-md mt-4 disabled:bg-gray-400"
      >
        {isSubmitting ? "Processing..." : "Borrow Book"}
      </button>

      {availableBooks.length === 0 && (
        <p className="text-sm text-red-600 mt-3">No books are currently available.</p>
      )}
    </form>
  );
}

export default BorrowingForm;
