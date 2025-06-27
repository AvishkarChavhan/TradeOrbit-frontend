import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="h-screen mt-5 mb-5 pb-5 flex flex-col items-center justify-center  text-center px-4">
      <h1 className="text-9xl font-extrabold ">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mt-3 ">
        Oops! Page not found.
      </h2>
      <p className="mt-2 ">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <h4>
        <Link
          to="/"
          className="mt-6 px-6 py-3  text-black rounded-lg text-lg  "
          style={{ textDecoration: "none" }}
        >
          Go back to Home
        </Link>
      </h4>
    </div>
  );
}
