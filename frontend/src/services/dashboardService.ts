
import { apiRequest } from "./api";

export interface DashboardStatistics {
  totalBooks: number;
  availableBooks: number;
  borrowedBooks: number;
  totalBorrowings: number;
  activeBorrowings: number;
  overdueBorrowings: number;
}

export async function getDashboardStatistics(): Promise<DashboardStatistics> {
  return apiRequest<DashboardStatistics>(
    "dashboard/statistics.php"
  );
}
