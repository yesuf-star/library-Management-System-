
import type { FormEvent } from "react";
import type { Book } from "../types";

interface BookFormProps {
  editingBook: Book | null;
  onSave: (book: Book) => void;
  onCancel: () => void;
}

function BookForm({
  editingBook,
  onSave,
  onCancel,
}: BookFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const quantity = Number(formData.get("quantity"));

    const book: Book = {
      id: editingBook ? editingBook.id : Date.now(),
      title: String(formData.get("title")).trim(),
      author: String(formData.get("author")).trim(),
      isbn: String(formData.get("isbn")).trim(),
      category: String(formData.get("category")),
      publisher: String(formData.get("publisher")).trim(),
      publicationYear: Number(formData.get("publicationYear")),
      quantity,
      availableCopies: editingBook
        ? quantity -
          (editingBook.quantity - editingBook.availableCopies)
        : quantity,
    };

    onSave(book);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-lg border bg-white p-5 shadow-sm"
    >
      <h3 className="mb-4 text-lg font-semibold">
        {editingBook ? "Edit Book" : "Register New Book"}
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <input
          required
          name="title"
          placeholder="Book Title"
          defaultValue={editingBook?.title || ""}
          className="rounded-md border p-2"
        />

        <input
          required
          name="author"
          placeholder="Author"
          defaultValue={editingBook?.author || ""}
          className="rounded-md border p-2"
        />

        <input
          required
          name="isbn"
          placeholder="ISBN"
          defaultValue={editingBook?.isbn || ""}
          className="rounded-md border p-2"
        />

        <select
          name="category"
          defaultValue={editingBook?.category || "Programming"}
          className="rounded-md border p-2"
        >
          <option value="Programming">Programming</option>
          <option value="Database">Database</option>
          <option value="Networking">Networking</option>
          <option value="Science">Science</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Other">Other</option>
        </select>

        <input
          required
          name="publisher"
          placeholder="Publisher"
          defaultValue={editingBook?.publisher || ""}
          className="rounded-md border p-2"
        />

        <input
          required
          type="number"
          name="publicationYear"
          min="1"
          placeholder="Publication Year"
          defaultValue={editingBook?.publicationYear || ""}
          className="rounded-md border p-2"
        />

        <input
          required
          type="number"
          name="quantity"
          min="1"
          step="1"
          placeholder="Quantity"
          defaultValue={editingBook?.quantity || ""}
          className="rounded-md border p-2"
        />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          {editingBook ? "Update Book" : "Save Book"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-gray-200 px-5 py-2 hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BookForm;
