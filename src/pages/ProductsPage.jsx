// src/pages/ProductsPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import SideNavigation from '../components/SideNavigation';
import { Link } from 'react-router-dom';
import { CiMenuFries } from 'react-icons/ci';
import toast from 'react-hot-toast';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const currentCategory = categoryName || searchParams.get('category');
  const currentSub = searchParams.get("sub");
  const [isNavOpen, setIsNavOpen] = useState(false);
  const searchQuery = searchParams.get("search") || "";

useEffect(() => {
  const fetchProducts = async () => {
    setLoading(true);
    const allProducts = await getProducts();
    let filteredProducts = allProducts;

    if (currentCategory) {
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.category &&
          product.category.toLowerCase() === currentCategory.toLowerCase()
      );
    }

    if (currentSub) {
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.subcategory &&
          product.subcategory.toLowerCase() === currentSub.toLowerCase()
      );
    }

    if (searchQuery) {
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setProducts(filteredProducts);
    setLoading(false);
  };

  fetchProducts();
}, [currentCategory, currentSub, searchQuery]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 my-8 md:px-16">
      <div className="flex flex-row gap-5 items-center mb-5">

        <div className="flex justify-start md:hidden">
          <button onClick={() => setIsNavOpen(!isNavOpen)}>
            <CiMenuFries className="text-2xl" />
          </button>
        </div>

        <div className="text-sm text-gray-500">
          <Link to="/" className="hover:underline">Home</Link> /
          <Link to="/products" className="hover:underline"> Products</Link> /
          <span className="text-black">{currentCategory ? currentCategory.replace(/-/g, ' ') : 'All Products'}</span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/4">
          <SideNavigation isNavOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
        </div>

        <div className="flex-1 mt-8 md:mt-0 md:ml-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">
              {currentCategory ? currentCategory.replace(/-/g, ' ') : 'All Products'}
            </h1>
            <Link
              to="/products"
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
            >
              Show All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="text-gray-500 col-span-full">No products found in this category.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;