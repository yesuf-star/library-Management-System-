
import type { Borrowing } from "../types";
import { apiRequest } from "./api";

interface ApiBorrowing {
  id: number;
  book_id: number;
  book_title: string;
  borrower_name: string;
  borrower_id: string;
  borrow_date: string;
  return_date: string;
  actual_return_date: string | null;
  status: "Borrowed" | "Returned" | "Overdue";
}

type BorrowingInput = {
  bookId: number;
  bookTitle?: string;
  borrowerName: string;
  borrowerId: string;
  borrowDate: string;
  returnDate: string;
};

function formatBorrowing(item: ApiBorrowing): Borrowing {
  return {
    id: Number(item.id),
    bookId: Number(item.book_id),
    bookTitle: item.book_title,
    borrowerName: item.borrower_name,
    borrowerId: item.borrower_id,
    borrowDate: item.borrow_date,
    returnDate: item.return_date,
    actualReturnDate: item.actual_return_date ?? undefined,
    status: item.status,
  };
}

export async function getBorrowings(): Promise<Borrowing[]> {
  const data = await apiRequest<ApiBorrowing[]>(
    "borrowings/read.php"
  );

  return data.map(formatBorrowing);
}

export async function createBorrowing(
  borrowing: BorrowingInput
): Promise<number> {
  const data = await apiRequest<{ id: number }>(
    "borrowings/create.php",
    {
      method: "POST",
      body: JSON.stringify({
        book_id: borrowing.bookId,
        borrower_name: borrowing.borrowerName,
        borrower_id: borrowing.borrowerId,
        borrow_date: borrowing.borrowDate,
        return_date: borrowing.returnDate,
      }),
    }
  );

  return data.id;
}

export async function returnBorrowing(id: number): Promise<void> {
  await apiRequest<null>("borrowings/update.php", {
    method: "PUT",
    body: JSON.stringify({ id }),
  });
}

export async function deleteBorrowing(id: number): Promise<void> {
  await apiRequest<null>("borrowings/delete.php", {
    method: "DELETE",
    body: JSON.stringify({ id }),
  });
}
