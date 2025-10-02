// src/components/Footer.jsx
import React from 'react';
import { AiOutlineSend } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import { ASSETS } from '../assets';

const Footer = () => {
 return (
  <footer className="bg-black text-white p-10">
   <div className="container mx-auto">
    {/* Main grid for responsive layout */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-20 py-10">
     {/* Exclusive/Subscribe Section */}
     <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
      <h2 className="text-2xl font-bold mb-4">Nova Store</h2>
      <p className="mb-2">Subscribe</p>
      <h4 className='text-sm mb-4'>Get 10% off your first order</h4>
      <div className="relative w-full max-w-[250px]">
       <input
        type="email"
        placeholder="Enter your email"
        className="w-full py-2 px-4 rounded-md border border-gray-300 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:border-white"
       />
       <AiOutlineSend className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white cursor-pointer text-xl" />
      </div>
     </div>

     {/* Support Section */}
     <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
      <h3 className='text-lg font-semibold mb-4'>Support</h3>
      <p className="text-gray-400 text-sm mb-1 hover:text-gray-200">111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.</p>
      <p className="text-gray-400 text-sm mb-1 hover:text-gray-200">novastore@gmail.com</p>
      <p className="text-gray-400 text-sm hover:text-gray-200">+234 81 6840 8861</p>
     </div>

     {/* Account Section */}
     <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
      <h3 className='text-lg font-semibold mb-4'>Account</h3>
      <ul className="space-y-2">
       <li><a href='/account' className="text-gray-400 text-sm hover:text-gray-200 transition-colors">My Account</a></li>
       <li><Link to="/login" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Login / Register</Link></li>
       <li><Link to="/cart" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Cart</Link></li>
       <li><Link to="/wishlist" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Wishlist</Link></li>
       <li><Link to="/products" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Shop</Link></li>
      </ul>
     </div>

     {/* Quick Link Section */}
     <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
      <h3 className='text-lg font-semibold mb-4'>Quick Link</h3>
      <ul className="space-y-2">
       <li><a href='/policy' className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Privacy Policy</a></li>
       <li><Link to="/terms" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Terms of Use</Link></li>
       <li><Link to="/faq" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">FAQ</Link></li>
       <li><Link to="/contact" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">Contact</Link></li>
      </ul>
     </div>

     {/* Download App Section */}
     <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
      <h2 className="text-lg font-semibold mb-4">Download App</h2>
      <p className="text-gray-400 text-sm mb-4">Save $3 with App New User Only</p>
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
       <img src={ASSETS['qrcode']} alt="QR Code" className='w-24 h-24' />
       <div className="flex flex-col gap-2">
        <img src={ASSETS['googleapp']} alt="Google App" className='w-30' />
        <img src={ASSETS['appstore']} alt="App Store" className='w-30' />
       </div>
      </div>
      <div className="flex space-x-4">
       <a href="#"><img src={ASSETS['facebook']} alt="Facebook" className='w-5 h-5' /></a>
       <a href="#"><img src={ASSETS['x']} alt="X" className='w-5 h-5' /></a>
       <a href="#"><img src={ASSETS['instagram']} alt="Instagram" className='w-5 h-5' /></a>
       <a href="#"><img src={ASSETS['linkedin']} alt="LinkedIn" className='w-5 h-5' /></a>
      </div>
     </div>
    </div>
   </div>
   {/* Copyright Section */}
   <div className="container mx-auto mt-10 border-t border-gray-700 pt-6">
    <p className="text-center text-gray-500 text-sm">&copy; 2024 Nova Store. All rights reserved.</p>
   </div>
  </footer>
 );
};

export default Footer;