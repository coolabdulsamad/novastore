// src/components/CartItem.jsx
import React from 'react';
import { useCartStore } from '../store/useCartStore';
import { FaTimes } from 'react-icons/fa';

const CartItem = ({ item, isSelected, onSelect }) => {
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const removeItem = useCartStore(state => state.removeItem);

  const handleQuantityChange = (change) => {
    updateQuantity(item.uniqueId, item.quantity + change);
  };

  const subtotal = item.price * item.quantity;

  return (
    <div
      className={`flex flex-col md:grid md:grid-cols-4 items-center border-b border-gray-200 py-6 px-2 md:px-0 transition-colors cursor-pointer ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
      onClick={() => onSelect(item.uniqueId)}
    >
      {/* Product Name & Image */}
      <div className="flex items-center space-x-4 mb-4 md:mb-0 md:col-span-1">
        <div className="relative">
          {isSelected && (
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevents the parent div click
                removeItem(item.uniqueId);
              }}
              className="absolute -top-1 -left-1 text-red-500 bg-white rounded-full p-1 z-10"
            >
              <FaTimes />
            </button>
          )}
          <img src={item.images[0]} alt={item.name} className="w-20 h-20 md:w-24 md:h-24 object-contain" />
        </div>
        <p className="font-medium text-gray-800 flex-grow">{item.name}</p>
      </div>

      {/* Price, Quantity, Subtotal for mobile (stacked) */}
      <div className="flex flex-col md:hidden space-y-2 text-sm text-gray-600">
        <div className="flex justify-between w-full">
          <span>Price:</span>
          <span>${item.price}</span>
        </div>
        <div className="flex justify-between w-full gap-2">
          <span>Quantity:</span>
          <div className="flex items-center border border-gray-300 rounded-md">
            <button onClick={(e) => {e.stopPropagation(); handleQuantityChange(-1);}} className="px-2 py-1">-</button>
            <span className="px-4 border-l border-r">{item.quantity}</span>
            <button onClick={(e) => {e.stopPropagation(); handleQuantityChange(1);}} className="px-2 py-1">+</button>
          </div>
        </div>
        <div className="flex justify-between w-full font-semibold">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Price, Quantity, Subtotal for desktop (inline) */}
      <p className="hidden md:block text-gray-600 md:col-span-1">${item.price}</p>
      <div className="hidden md:flex items-center border border-gray-300 rounded-md w-fit md:col-span-1">
        <button onClick={(e) => {e.stopPropagation(); handleQuantityChange(-1);}} className="px-2 py-1">-</button>
        <span className="px-3 border-l border-r">{item.quantity}</span>
        <button onClick={(e) => {e.stopPropagation(); handleQuantityChange(1);}} className="px-2 py-1">+</button>
      </div>
      <p className="hidden md:block font-semibold text-gray-800 md:col-span-1">${subtotal.toFixed(2)}</p>
    </div>
  );
};

export default CartItem;