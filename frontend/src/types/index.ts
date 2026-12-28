
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publisher: string;
  publicationYear: number;
  quantity: number;
  availableCopies: number;
}


export interface Borrowing {
  id: number;
  bookId: number;
  bookTitle?: string;
  borrowerName: string;
  borrowerId: string;
  borrowDate: string;
  returnDate: string;
  actualReturnDate?: string;
  status: "Borrowed" | "Returned" | "Overdue";
}
