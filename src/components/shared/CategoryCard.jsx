// src/components/shared/CategoryCard.jsx
import React from 'react';
import { FaPhone, FaLaptop, FaCamera, FaHeadphones, FaGamepad, FaCube } from 'react-icons/fa';

const icons = {
  'phones': FaPhone,
  'computers': FaLaptop,
  'camera': FaCamera,
  'headphones': FaHeadphones,
  'gaming': FaGamepad,
  'others': FaCube
};

const CategoryCard = ({ category }) => {
  const Icon = icons[category.slug] || FaCube;
  return (
    <div className="flex flex-col items-center justify-center w-28 h-28 border border-gray-300 rounded-md hover:bg-red-500 hover:text-white transition-colors cursor-pointer">
      <Icon className="text-3xl mb-2" />
      <p className="text-sm capitalize">{category.name}</p>
    </div>
  );
};

export default CategoryCard;