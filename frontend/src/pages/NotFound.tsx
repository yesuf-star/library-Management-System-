import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="bg-white border rounded-md p-8 text-center">
      <h2 className="text-2xl font-semibold text-gray-800">Page not found</h2>
      <p className="text-gray-500 mt-2">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md mt-5">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;
