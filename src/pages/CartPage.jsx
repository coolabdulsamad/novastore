import React, { useState, useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';

const CartPage = () => {
 const cart = useCartStore(state => state.cart);
 const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
 const navigate = useNavigate();
 const [selectedItemId, setSelectedItemId] = useState(null);

 
 useEffect(() => {
  setSelectedItemId(null);
 }, [cart]);

 const handleUpdateCart = () => {
  if (selectedItemId) {
   const selectedItem = cart.find(item => item.uniqueId === selectedItemId);
   if (selectedItem) {
    navigate(`/product/${selectedItem.id}`);
   }
  }
 };

 const handleSelect = (itemId) => {
  
  setSelectedItemId(prevId => (prevId === itemId ? null : itemId));
 };

 return (
  
  <div className="container mx-auto px-4 md:px-20 py-8">
   <div className="text-sm text-gray-500 mb-8">
    <Link to="/" className="hover:underline">Home</Link> / <span>Cart</span>
   </div>

   <div className="hidden md:block border border-gray-200 rounded-md shadow-sm mb-8">
    <div className="grid grid-cols-4 font-semibold text-gray-500 p-4">
     <p className="pl-16">Product</p>
     <p>Price</p>
     <p>Quantity</p>
     <p>Subtotal</p>
    </div>
   </div>
   
   {cart.length === 0 ? (
    <div className="text-center py-10 text-gray-500">
     <p>Your cart is empty.</p>
     <Link to="/" className="text-red-500 hover:underline mt-4 inline-block">Return To Shop</Link>
    </div>
   ) : (
    cart.map(item => (
     <CartItem
      key={item.uniqueId}
      item={item}
      isSelected={item.uniqueId === selectedItemId}
      onSelect={handleSelect}
     />
    ))
   )}
   
   <div className="flex flex-col sm:flex-row justify-between mt-8 space-y-4 sm:space-y-0">
    <Link to="/" className="border border-gray-300 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors text-center">Return To Shop</Link>
    <button
     onClick={handleUpdateCart}
     className={`border border-gray-300 px-8 py-3 rounded-md transition-colors text-center ${selectedItemId ? 'bg-black text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
     disabled={!selectedItemId}
    >
     Update Cart
    </button>
   </div>

   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
    <div className="flex flex-col sm:flex-row items-end md:mb-55">
     <input type="text" placeholder="Coupon Code" className="w-full sm:flex-grow border border-gray-300 px-4 py-3 rounded-md sm:rounded-r-none focus:outline-none mb-4 sm:mb-0" />
     <button className="w-full sm:w-auto bg-red-500 text-white px-6 py-3 md:py-0.5 rounded-md sm:rounded-l-none hover:bg-red-600 transition-colors">Apply Coupon</button>
    </div>
    
    <div className="border border-gray-300 p-6 rounded-md w-full max-w-sm mx-auto md:ml-auto md:mr-0">
     <h2 className="text-xl font-bold mb-4">Cart Total</h2>
     <div className="flex justify-between border-b border-gray-200 pb-2 mb-2">
      <p className="text-gray-700">Subtotal:</p>
      <p className="font-semibold text-gray-800">${cartTotal.toFixed(2)}</p>
     </div>
     <div className="flex justify-between border-b border-gray-200 pb-2 mb-2">
      <p className="text-gray-700">Shipping:</p>
      <p className="font-semibold text-gray-800">Free</p>
     </div>
     <div className="flex justify-between font-bold text-lg">
      <p>Total:</p>
      <p>${cartTotal.toFixed(2)}</p>
     </div>
     <Link to="/checkout" className="w-full bg-red-500 text-white py-3 rounded-md mt-6 hover:bg-red-600 transition-colors block text-center">
      Proceed to checkout
     </Link>
    </div>
   </div>
  </div>
 );
};

export default CartPage;