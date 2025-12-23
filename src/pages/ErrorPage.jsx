import { useRouteError, Link } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        
        <h1 className="text-6xl font-extrabold text-red-500 mb-4">
          Oops!
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-2">
          Something went wrong
        </p>

        <p className="text-gray-600 mb-4">
          {error?.statusText || error?.message || "Page not found"}
        </p>

        <Link
          to="/"
          className="inline-block mt-4 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};
