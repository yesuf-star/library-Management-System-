
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-indigo-900 border-r text-white border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-6">
        Menu
      </h2>

      <nav className="space-y-2">
        <Link
          to="/"
          className="block px-4 py-3 rounded-md text-white hover:bg-indigo-700"
        >
          Dashboard
        </Link>

        <Link
          to="/books"
          className="block px-4 py-3 rounded-md text-white hover:bg-indigo-700"
        >
          Books
        </Link>

        <Link
          to="/borrowing"
          className="block px-4 py-3 rounded-md text-white hover:bg-indigo-700"
        >
          Borrowing
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
