import React from 'react';
import { Link } from 'react-router-dom';

const MyWishlistSection = () => {
  return (
    <div className="p-8 border border-gray-200 rounded-md shadow-sm text-center">
      <h2 className="text-2xl font-semibold text-red-500 mb-6">Wishlist</h2>
      <p className="text-gray-500 mb-4">Click below to manage your saved items.</p>
      <Link to="/wishlist" className="bg-red-500 text-white px-6 py-3 rounded-sm hover:bg-red-600 font-semibold transition-colors">
        Go to Wishlist
      </Link>
    </div>
  );
};

export default MyWishlistSection;