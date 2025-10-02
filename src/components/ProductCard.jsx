// src/components/ProductCard.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaEye, FaStar, FaShoppingCart, FaTrash, FaRegHeart } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';

const fallbackImage = "/placeholder.png";

const ProductCard = ({ product, showAddToCartButton = true }) => {
  const addItem = useCartStore(state => state.addItem);
  const removeItem = useCartStore(state => state.removeItem);
  const removeFromWishlist = useCartStore(state => state.removeFromWishlist);
  const addToWishlist = useCartStore(state => state.addToWishlist);
  const cart = useCartStore(state => state.cart);
  const wishlist  = useCartStore(state => state.wishlist)

  const [inCart, setInCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);

  const loggedin = JSON.parse(localStorage.getItem('loggedInUser')) || {};
  const userId = loggedin?.id;

  const color = product.colors?.[0] || 'no-color';
  const size = product.sizes?.[0] || 'no-size';
  const uniqueId = `${product.id}-${color}-${size}`;

  useEffect(() => {
    if (!userId) return;
    const storedCart = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];
    const exists = storedCart.some(item => item.uniqueId === uniqueId);
    setInCart(exists);
  }, [cart, product.id, color, size, userId]);

    useEffect(() => {
    if (!userId) return;
    const storedWishlist = JSON.parse(localStorage.getItem(`wishlist_${userId}`)) || [];
    const exists = storedWishlist.some(item => item.uniqueId === uniqueId);
    setInWishlist(exists);
  }, [wishlist, product.id, color, size, userId]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({ ...product, quantity: 1, color, size });
    toast.success('Product added to cart!');
  };

  const handleRemoveFromCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    removeItem(uniqueId);
    toast.success('Product removed from cart!');
  };

const handleRemoveFromWishlist = (e) => {
  e.preventDefault();
  e.stopPropagation();
  removeFromWishlist(product.id);
  toast.success('Product removed from wishlist!');
};

  const handleAddToWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(product);
    toast.success('Product added to wishlist!');
  };

  const saleTag = product.sale 
    ? <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">-{product.sale}%</span> 
    : null;

  const newTag = product.new 
    ? <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">NEW</span> 
    : null;

  const imageUrl = Array.isArray(product.images) && product.images.length > 0 
    ? product.images[0] 
    : fallbackImage;

  return (
    <div className="relative bg-white rounded-md shadow-md group">
      <div data-aos="fade-up" data-aos-delay="500" className="relative overflow-hidden bg-gray-100 p-4">
        {saleTag || newTag}
        <img src={imageUrl} alt={product.name} className="w-full h-40 object-contain" />
        <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button onClick={inWishlist ? handleRemoveFromWishlist : handleAddToWishlist} className="bg-white p-2 rounded-full shadow-md">
  {inWishlist ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
</button>
          <button className="bg-white p-2 rounded-full shadow-md"><FaEye /></button>
        </div>

        {showAddToCartButton && (
          <button
            onClick={inCart ? handleRemoveFromCart : handleAddToCart}
            className={`absolute bottom-0 left-0 right-0 py-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2 
              ${inCart ? "bg-red-600 text-white" : "bg-black text-white"}`}
          >
            {inCart ? <FaTrash /> : <FaShoppingCart />}
            <span>{inCart ? "Remove from Cart" : "Add To Cart"}</span>
          </button>
        )}
      </div>
      <div className="p-4">
        <Link 
          data-aos="fade-right" 
          data-aos-delay="1500" 
          to={`/product/${product.id}`} 
          className="font-semibold mt-2 block hover:underline"
        >
          {product.name}
        </Link>
        <div className="flex items-center space-x-2 mt-1">
          <p data-aos="fade-up" data-aos-delay="1700" className="text-red-500 font-bold">${product.price}</p>
          {product.originalPrice && (
            <p data-aos="fade-left" data-aos-delay="1850" className="text-gray-400 line-through">${product.originalPrice}</p>
          )}
        </div>
        <div data-aos="fade-left" data-aos-delay="2000" className="flex items-center text-yellow-400 text-sm mt-1 space-x-1">
          <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          <span className="text-xs text-gray-500">({product.reviewsCount || 0})</span>
        </div>
        {Array.isArray(product.colors) && product.colors.length > 0 && (
          <div className="flex space-x-1 mt-2">
            {product.colors.map((color, index) => (
              <div key={index} className="w-4 h-4 rounded-full" style={{ backgroundColor: color }}></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
