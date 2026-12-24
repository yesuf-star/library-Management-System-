
import type { FormEvent } from "react";
import type { Book } from "../types";

interface BookFormProps {
  editingBook: Book | null;
  onSave: (book: Book) => void;
  onCancel: () => void;
}

function BookForm({ editingBook, onSave, onCancel }: BookFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const quantity = Number(formData.get("quantity"));

    const book: Book = {
      id: editingBook ? editingBook.id : Date.now(),
      title: String(formData.get("title")),
      author: String(formData.get("author")),
      isbn: String(formData.get("isbn")),
      category: String(formData.get("category")),
      publisher: String(formData.get("publisher")),
      publicationYear: Number(formData.get("publicationYear")),
      quantity,
      availableCopies: editingBook
        ? quantity - (editingBook.quantity - editingBook.availableCopies)
        : quantity,
    };

    onSave(book);
    e.currentTarget.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-md p-5 mb-6"
    >
      <h3 className="text-lg font-semibold mb-4">
        {editingBook ? "Edit Book" : "Register New Book"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          required
          name="title"
          placeholder="Book Title"
          defaultValue={editingBook?.title || ""}
          className="border rounded-md p-2"
        />

        <input
          required
          name="author"
          placeholder="Author"
          defaultValue={editingBook?.author || ""}
          className="border rounded-md p-2"
        />

        <input
          required
          name="isbn"
          placeholder="ISBN"
          defaultValue={editingBook?.isbn || ""}
          className="border rounded-md p-2"
        />

        <select
          name="category"
          defaultValue={editingBook?.category || "Programming"}
          className="border rounded-md p-2"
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
          className="border rounded-md p-2"
        />

        <input
          required
          type="number"
          name="publicationYear"
          min="1"
          placeholder="Publication Year"
          defaultValue={editingBook?.publicationYear || ""}
          className="border rounded-md p-2"
        />

        <input
          required
          type="number"
          name="quantity"
          min="1"
          placeholder="Quantity"
          defaultValue={editingBook?.quantity || ""}
          className="border rounded-md p-2"
        />
      </div>

      <div className="flex gap-3 mt-5">
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md"
        >
          {editingBook ? "Update Book" : "Save Book"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 px-5 py-2 rounded-md"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BookForm;
