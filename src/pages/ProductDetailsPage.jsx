// src/pages/ProductDetailsPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaHeart } from 'react-icons/fa';
import { getProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  // Zustand Actions and State
  const addItem = useCartStore(state => state.addItem);
  const updateItem = useCartStore(state => state.updateItem);
  const cart = useCartStore(state => state.cart);
  const addToWishlist = useCartStore(state => state.addToWishlist);

  const availableColors = ['#DB4444', '#0000FF'];
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL'];

  useEffect(() => {
    const fetchAndSetState = async () => {
      setLoading(true);
      const allProducts = await getProducts();
      const foundProduct = allProducts.find(p => p.id === id);

      if (foundProduct) {
        setProduct(foundProduct);
        setMainImage(foundProduct.images[0]);
        
        const existingCartItem = cart.find(item => item.id === id);

        if (existingCartItem) {
          setQuantity(existingCartItem.quantity);
          setSelectedColor(existingCartItem.color || availableColors[0]);
          setSelectedSize(existingCartItem.size || availableSizes[0]);
        } else {
          setQuantity(1);
          setSelectedColor(foundProduct.colors?.[0] || availableColors[0]);
          setSelectedSize(foundProduct.sizes?.[0] || availableSizes[0]);
        }
        
        const related = allProducts
          .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
      setLoading(false);
      toast.success(`Product details loaded! for ${foundProduct.name}`, { id: "loadProductDetails" });
    };

    fetchAndSetState();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    
    const existingCartItem = cart.find(item =>
      item.id === id &&
      item.color === selectedColor &&
      item.size === selectedSize
    );
    
    if (existingCartItem) {
      setQuantity(existingCartItem.quantity);
    } else {
      setQuantity(1);
    }

  }, [cart, id, selectedColor, selectedSize, product]);


  if (loading) {
    return <div className="text-center py-20 text-gray-700">Loading product details...</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-red-500">Product not found.</div>;
  }
  
  const handleAddToCart = () => {
    const uniqueId = `${product.id}-${selectedColor}-${selectedSize}`;
    const existingItem = cart.find(item => item.uniqueId === uniqueId);
    
    if (existingItem) {
      updateItem(uniqueId, quantity, selectedColor, selectedSize);
      toast.success("Cart updated!", { id: `updateCart_${uniqueId}` });
    } else {
      addItem({ ...product, quantity, color: selectedColor, size: selectedSize });
      toast.success("Item added to cart!", { id: `addToCart_${uniqueId}` });
    }
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    toast.success("Item added to wishlist!", { id: `addToWishlist_${product.id}` });
  };

  const handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, quantity + change);
    setQuantity(newQuantity);
    
    const uniqueId = `${product.id}-${selectedColor}-${selectedSize}`;
    const existingItem = cart.find(item => item.uniqueId === uniqueId);
    
    if (existingItem) {
      updateItem(uniqueId, newQuantity, selectedColor, selectedSize);
    }
  };

  const handleThumbnailClick = (image) => setMainImage(image);
  
  const uniqueId = `${product.id}-${selectedColor}-${selectedSize}`;
  const isInCart = !!cart.find(item => item.uniqueId === uniqueId);
  

  return (
    <div className="container mx-auto px-4 md:px-17 py-8">
      <div className="text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:underline">Home</Link> / <span className="capitalize">{product.category}</span> / <span>{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col-reverse md:flex-row-reverse space-y-4 md:space-y-0 md:space-x-4 gap-5">
          <div className="flex-grow flex items-center justify-center bg-gray-100 p-1 rounded-md">
            <img src={mainImage} alt={product.name} className="max-h-96 h-100 w-100 object-contain" />
          </div>
          <div className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} thumbnail ${index + 1}`}
                className={`w-26 h-22 object-contain p-2 bg-gray-100 rounded-md cursor-pointer transition-colors ${mainImage === img ? 'border-2 border-red-500' : 'border border-gray-300'}`}
                onClick={() => handleThumbnailClick(img)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="flex items-center space-x-4">
            <div className="flex text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-300" />
            </div>
            <p className="text-gray-500">(150 Reviews)</p>
            <span className="text-green-500 font-semibold">In Stock</span>
          </div>

          <p className="text-2xl font-bold">${product.price}</p>
          <p className="text-gray-600">{product.description}</p>
          <hr className="my-4" />

          <div>
            <p className="font-semibold mb-2">Colours:</p>
            <div className="flex space-x-2">
              {availableColors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(color)}
                  className={`w-5 h-5 rounded-full border-2 transition-all ${selectedColor === color ? 'border-black' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                ></button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold mb-2">Size:</p>
            <div className="flex space-x-2">
              {availableSizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border rounded-md flex items-center justify-center font-semibold transition-colors ${selectedSize === size ? 'bg-red-500 text-white' : 'hover:bg-red-500 hover:text-white'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center border rounded-md">
              <button onClick={() => handleQuantityChange(-1)} className="p-3 hover:bg-gray-200 text-2xl font-semibold">-</button>
              <span className="px-4 border-l border-r">{quantity}</span>
              <button onClick={() => handleQuantityChange(1)} className="p-3 hover:bg-gray-200 text-2xl font-semibold">+</button>
            </div>
            <button onClick={handleAddToCart} className="bg-red-500 text-white px-8 py-3 rounded-md hover:bg-red-600 font-semibold">
              {isInCart ? 'Update Cart' : 'Buy Now'}
            </button>
            <button onClick={handleAddToWishlist} className="bg-white text-black p-4 rounded-md border border-gray-300 hover:bg-gray-100">
              <FaHeart />
            </button>
          </div>

          <div className="border rounded-md mt-6">
            <div className="flex items-center space-x-4 p-4 border-b">
              <span className="text-2xl">🚚</span>
              <div>
                <h4 className="font-semibold">Free Delivery</h4>
                <p className="text-sm text-gray-500">Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
              <span className="text-2xl">📦</span>
              <div>
                <h4 className="font-semibold">Return Delivery</h4>
                <p className="text-sm text-gray-500">Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl font-bold border-l-4 border-red-500 pl-4 mb-8">Related Items</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsPage;