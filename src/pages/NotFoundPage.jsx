// src/pages/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-6xl md:text-8xl font-bold mb-4">
        404 Not Found
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-8">
        Your visited page not found. You may go home page.
      </p>
      <Link
        to="/"
        className="bg-red-500 text-white px-8 py-3 rounded-md font-semibold transition-colors duration-300 hover:bg-red-600"
      >
        Back to home page
      </Link>
    </div>
  );
};

export default NotFoundPage;