
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-52 min-h-screen bg-gray-700 text-white border-r p-4">
      <h2 className="font-semibold text-gray-200 mb-5">
        Menu
      </h2>

      <div className="flex flex-col gap-3">
        <Link
          to="/"
          className="py-2 px-5 rounded hover:bg-blue-800"
        >
          Dashboard
        </Link>

        <Link
          to="/books"
          className="py-2 px-5 rounded hover:bg-blue-800"
        >
          Books
        </Link>

        <Link
          to="/add-book"
          className="py-2 px-5 rounded hover:bg-blue-800"
        >
          Add Book
        </Link>

        <Link
          to="/borrowing"
          className="py-2 px-5 rounded hover:bg-blue-800"
        >
          Borrowing
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
