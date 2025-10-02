// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaHeart, FaUser, FaShoppingCart, FaSearch, FaRegUser } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';
import { ASSETS } from '../assets';
import { IoMdMenu, IoMdClose, IoIosCart, IoIosListBox } from 'react-icons/io';
import { BiUserCheck, BiLogOut } from 'react-icons/bi';
import { IoStarOutline, IoReceiptOutline, IoCloseCircleOutline } from 'react-icons/io5';
import { getProducts } from '../api/products'

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const cartItemCount = useCartStore(state => state.countCartItems());
  const wishlistItemCount = useCartStore(state => state.countWishlistItems());
  const location = useLocation();

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('loggedInUser'));
      if (user) {
        setLoggedInUser(user);
      } else {
        setLoggedInUser(null);
      }
    } catch (error) {
      console.error("Failed to parse loggedInUser from localStorage", error);
      setLoggedInUser(null);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setLoggedInUser(null);
    setProfileMenuOpen(false);
  };

  const navigate = useNavigate();
  const [searchterms, setsearchterms] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setsearchterms(value);

    if (value.trim() === "") {
      navigate("/products");
    } else {
      navigate(`/products?search=${encodeURIComponent(value)}`);
    }
  };

  const profileMenuItems = [
    { icons: <FaRegUser />, name: 'Manage My Account', path: '/account' },
    { icons: <IoIosListBox />, name: 'My Orders', path: '/orders' },
    { icons: <IoCloseCircleOutline />, name: 'My Cancellations', path: '/cancellations' },
    { icons: <IoStarOutline />, name: 'My Reviews', path: '/reviews' },
    { icons: <BiLogOut />, name: 'Logout', onClick: handleLogout }
  ];

  const desktopMenuItems = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
    { name: 'Sign Up', path: '/signup' }
  ];

  const renderMenuItems = (items) => {
    return items.map(item => {
      const isActive = location.pathname === item.path;
      const finalClasses = isActive ? "text-red-500 font-semibold border-b-2 border-red-500" : "hover:text-red-500 transition-colors";
      return (
        <Link
          key={item.name}
          to={item.path}
          className={`block px-4 py-2 text-lg ${finalClasses}`}
          onClick={() => setIsNavOpen(false)}
        >
          {item.name}
        </Link>
      );
    });
  };

  const renderProfileMenu = () => {
    return profileMenuItems.map(item => (
      <div key={item.name}>
        {item.onClick ? (
          <button
            onClick={item.onClick}
            className="flex items-center space-x-2 w-full px-4 py-2 text-white hover:text-black transition-colors"
          >
            {item.icons}
            <span>{item.name}</span>
          </button>
        ) : (
          <Link
            to={item.path}
            className="flex items-center space-x-2 px-4 py-2 text-white hover:text-black transition-colors"
            onClick={() => setProfileMenuOpen(false)}
          >
            {item.icons}
            <span>{item.name}</span>
          </Link>
        )}
      </div>
    ));
  };

  return (
    <>
      <div className={`fixed w-full top-0 z-50 transition-transform duration-300 ${isVisible ? 'transform-none' : '-translate-y-full'}`}>
        <div className="bg-black text-white text-center py-2 text-sm hidden md:block">
          <p>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
            <a href="#" className="font-semibold underline ml-2">ShopNow</a>
          </p>
        </div>

        <nav className="bg-white py-4 shadow-sm">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold">
              <img src={ASSETS['novastorecrop2']} alt="NovaStore" className="h-12 w-auto" />
            </Link>

            <div className="hidden md:flex space-x-8">
              <Link to="/" className={`hover:text-red-500 transition-colors ${location.pathname === '/' ? 'text-red-500 font-semibold border-b-2 border-red-500' : ''}`}>Home</Link>
              <Link to="/contact" className={`hover:text-red-500 transition-colors ${location.pathname === '/contact' ? 'text-red-500 font-semibold border-b-2 border-red-500' : ''}`}>Contact</Link>
              <Link to="/about" className={`hover:text-red-500 transition-colors ${location.pathname === '/about' ? 'text-red-500 font-semibold border-b-2 border-red-500' : ''}`}>About</Link>
              {loggedInUser ? (
                <Link to="/products" className={`hover:text-red-500 transition-colors ${location.pathname === '/products' ? 'text-red-500 font-semibold border-b-2 border-red-500' : ''}`}>Products</Link>
              ) : (
                <Link to="/signup" className={`hover:text-red-500 transition-colors ${location.pathname === '/signup' ? 'text-red-500 font-semibold border-b-2 border-red-500' : ''}`}>Sign Up</Link>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-md px-4 py-2">
                <input
                  value={searchterms}
                  onChange={handleSearchChange}
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent text-sm focus:outline-none w-full"
                />
                <FaSearch className="ml-2 text-gray-500" />
              </div>
              <div className="flex items-center space-x-4 text-xl">
                <Link to="/wishlist" className="hidden md:flex relative hover:text-red-500 transition-colors">
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{wishlistItemCount}</span>
                  <FaHeart />
                </Link>
                <Link to="/cart" className="relative hover:text-red-500 transition-colors">
                  <FaShoppingCart />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{cartItemCount}</span>
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="hover:text-red-500 transition-colors focus:outline-none"
                  >
                    {profileMenuOpen ? <IoMdClose /> : <FaUser />}
                  </button>
                  {profileMenuOpen && (
                    <div className="absolute top-8 right-0 bg-[#514E52] border shadow-lg rounded-md w-max z-50 py-2">
                      {renderProfileMenu()}
                    </div>
                  )}
                </div>
                <button
                  className="md:hidden"
                  onClick={() => setIsNavOpen(!isNavOpen)}
                >
                  {isNavOpen ? <IoMdClose className="text-3xl" /> : <IoMdMenu className="text-3xl" />}
                </button>
              </div>
            </div>
          </div>

          {isNavOpen && (
            <div className="md:hidden bg-white border-t shadow-md absolute top-full left-0 w-full z-50">
              {loggedInUser ? (
                <>
                  {renderMenuItems([
                    { name: 'Home', path: '/' },
                    { name: 'Contact', path: '/contact' },
                    { name: 'About', path: '/about' },
                    { name: 'Products', path: '/products' },
                    { name: 'Cart', path: '/cart' },
                    { name: 'Orders', path: '/orders' },
                    { name: 'Wishlist', path: '/wishlist' }
                  ])}
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-lg hover:text-red-500 transition-colors">
                    Logout
                  </button>
                </>
              ) : (
                renderMenuItems(desktopMenuItems)
              )}
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;