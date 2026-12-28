
import type { Book } from "../types";
import { apiRequest } from "./api";

interface ApiBook {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publisher: string;
  publication_year: number;
  quantity: number;
  available_copies: number;
}

type BookInput = Omit<Book, "id" | "availableCopies">;

function formatBook(book: ApiBook): Book {
  return {
    id: Number(book.id),
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    category: book.category,
    publisher: book.publisher,
    publicationYear: Number(book.publication_year),
    quantity: Number(book.quantity),
    availableCopies: Number(book.available_copies),
  };
}

export async function getBooks(
  search = "",
  category = "All"
): Promise<Book[]> {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (category !== "All") params.set("category", category);

  const query = params.toString();

  const data = await apiRequest<ApiBook[]>(
    `books/read.php${query ? `?${query}` : ""}`
  );

  return data.map(formatBook);
}

export async function createBook(book: BookInput): Promise<number> {
  const data = await apiRequest<{ id: number }>("books/create.php", {
    method: "POST",
    body: JSON.stringify({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      publisher: book.publisher,
      publication_year: book.publicationYear,
      quantity: book.quantity,
    }),
  });

  return data.id;
}

export async function updateBook(book: Book): Promise<void> {
  await apiRequest<null>("books/update.php", {
    method: "PUT",
    body: JSON.stringify({
      id: book.id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      publisher: book.publisher,
      publication_year: book.publicationYear,
      quantity: book.quantity,
    }),
  });
}

export async function deleteBook(id: number): Promise<void> {
  await apiRequest<null>("books/delete.php", {
    method: "DELETE",
    body: JSON.stringify({ id }),
  });
}
