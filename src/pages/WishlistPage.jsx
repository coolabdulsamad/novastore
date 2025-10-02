// src/pages/WishlistPage.jsx
import React from 'react';
import { useCartStore } from '../store/useCartStore';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { FaTrashAlt, FaShoppingBag } from 'react-icons/fa';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const wishlist = useCartStore(state => state.wishlist);
  const moveItemToCartFromWishlist = useCartStore(state => state.moveItemToCartFromWishlist);
  const removeFromWishlist = useCartStore(state => state.removeFromWishlist);

  const handleMoveToCart = (item) => {
    moveItemToCartFromWishlist(item);
    toast.success("Item moved to cart!", { id: `moveToCart_${item.id}` });
  };
  
  const handleRemoveFromWishlist = (itemId) => {
    removeFromWishlist(itemId);
    toast.success("Item removed from wishlist!", { id: `removeFromWishlist_${itemId}` });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Wishlist ({wishlist.length})</h2>
        <button className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-100">
          Move All To Bag
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">Your wishlist is empty.</p>
          <Link to="/" className="text-red-500 hover:underline mt-2 inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.map(item => (
            <div key={item.id} className="relative group">
              <ProductCard product={item} showAddToCartButton={false} /> {/* Hide the default button here */}
              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  className="bg-white p-2 rounded-full shadow-md text-red-500 hover:bg-gray-100"
                  onClick={() => handleRemoveFromWishlist(item.id)}
                >
                  <FaTrashAlt />
                </button>
              </div>
              <button 
                className="absolute bottom-0 left-0 right-0 bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleMoveToCart(item)}
              >
                <FaShoppingBag className="inline-block mr-2" />
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;