// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { getProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import SideNavigation from '../components/SideNavigation';
import CountdownTimer from '../components/shared/CountdownTimer.jsx';
import CategoryCard from '../components/shared/CategoryCard.jsx';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { ASSETS } from '../assets/index.js';
import { Link } from 'react-router-dom';
import { IoLogoApple } from 'react-icons/io5';
import { SiSamsung, SiSamsungpay } from 'react-icons/si';
import { FcGoogle } from 'react-icons/fc';
import { CiMenuFries } from 'react-icons/ci';
import toast from 'react-hot-toast';

const slides = [
    {
        icon: <IoLogoApple className="text-5xl" />,
        productName: "iPhone 14 Series",
        title: "Up to 10% Off Voucher",
        image: ASSETS['iphone'],
        link: "/shop"
    },
    {
        icon: <SiSamsungpay className="text-5xl" />,
        productName: "Samsung Galaxy S23",
        title: "Save Big on Samsung",
        image: ASSETS['samsung'],
        link: "/shop"
    },
    {
        icon: <FcGoogle className="text-5xl" />,
        productName: "Google Pixel 8",
        title: "Exclusive Deals on Pixel",
        image: ASSETS['googlepixel'],
        link: "/shop"
    },
];

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isNavOpen, setIsNavOpen] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
        }, 100000);

        return () => clearInterval(interval);
    }, []);

    const goToSlide = (slideIndex) => {
        setCurrentSlide(slideIndex);
    };

    const { icon, productName, title, image, link } = slides[currentSlide];

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            const data = await getProducts();
            setProducts(data);
            setLoading(false);
            toast.success("Products loaded successfully!", { id: "loadProducts" });
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-screen"><p className="text-2xl">Loading...</p></div>;
    }

    const flashSales = products.slice(0, 4).map(p => ({ ...p, sale: 35, originalPrice: p.price * 1.5 }));
    const bestSelling = products.slice(4, 8);
    const exploreProducts = products.slice(8, 16);
    const newArrivals = products.slice(16, 20).map(p => ({ ...p, new: true }));

    const categories = [
        { name: 'Electronics', slug: 'electronics' },
        { name: 'Sports', slug: 'sports' },
        { name: 'Furniture', slug: 'furniture' },
        { name: 'Health', slug: 'health' },
        { name: 'Appliances', slug: 'home-appliances' },
        { name: 'Men\'s Fashion', slug: 'mens-fashion' },
    ];

    return (
        <div className="container mx-auto px-4 md:px-16">
            <div className="flex justify-start py-4 md:hidden">
                <button onClick={() => setIsNavOpen(!isNavOpen)}>
                    <CiMenuFries className="text-2xl" />
                </button>
            </div>
            <section className="flex my-8 gap-3">
                <SideNavigation isNavOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
                <div data-aos='fade-left' data-aos-delay='1000' className="relative w-full">
                    <div className="bg-black text-white p-6 md:p-12 rounded-md flex flex-col md:flex-row items-center justify-between md:min-h-[300px]"> {/* Added min-height */}
                        <div className="w-full md:w-1/2 mb-8 md:mb-0">
                            <div data-aos='fade-left' data-aos-delay='1500' className="flex gap-5 items-center">
                                {icon}
                                <h4 className="mt-3">{productName}</h4>
                            </div>
                            <h1 data-aos='fade-up' data-aos-delay='1700' className="text-2xl md:text-5xl font-bold mt-3">{title}</h1>
                            <Link data-aos='fade-right' data-aos-delay='2000' to={`/products?category=Electronics&sub=Phones`} className="mt-4 inline-block text-lg font-semibold border-b-2 border-white hover:border-gray-400">
                                Shop Now &rarr;
                            </Link>
                        </div>
                        <div data-aos='zoom-out' data-aos-delay='2000' className="w-full md:w-1/2">
                            <div className="hidden w-full h-48 md:h-72 md:flex items-center justify-center">
                                <img
                                    src={image}
                                    alt={productName}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-red-500' : 'bg-gray-400'
                                    }`}
                            ></button>
                        ))}
                    </div>
                </div>

            </section>

            <section className="my-16">
                <div className="flex items-end justify-between mb-8 border-b border-gray-300 pb-4">
                    <div className="flex items-center space-x-4">
                        <div className="w-4 h-8 bg-red-500"></div>
                        <div>
                            <p className="text-red-500 text-sm font-semibold">Today's</p>
                            <h2 className="md:text-3xl text-l font-bold">Flash Sales</h2>
                        </div>
                    </div>
                    <div className="flex items-center space-x-6">
                        <CountdownTimer days="03" hours="23" minutes="19" seconds="56" />
                        <div className="space-x-2 hidden md:flex">
                            <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowLeft /></button>
                            <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowRight /></button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {flashSales.map(product => <ProductCard key={product.id} product={product} />)}
                </div>
                <div className="text-center mt-10">
                    <Link to='/products' className="bg-red-500 text-white px-8 py-3 rounded-md hover:bg-red-600 transition-colors">
                        View All Products
                    </Link>
                </div>
            </section>

            <section className="my-16">
                <div className="flex items-center justify-between mb-8 border-l-4 border-red-500 pl-4">
                    <h2 className="text-2xl font-bold">Browse By Category</h2>
                    <div className="hidden space-x-2 md:flex">
                        <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowLeft /></button>
                        <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowRight /></button>
                    </div>
                </div>
<div className="flex justify-between flex-wrap p-2">
  {categories.map((category) => (
    <Link
      key={category.slug}
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className="m-2"
    >
      <CategoryCard category={category} />
    </Link>
  ))}
</div>

            </section>

            <section className="my-16">
                <div className="flex items-end justify-between mb-8 border-l-4 border-red-500 pl-4">
                    <div>
                        <p className="text-red-500 text-sm font-semibold">This Month</p>
                        <h2 className="md:text-3xl text-l font-bold">Best Selling Products</h2>
                    </div>
                    <button className="bg-red-500 text-white px-8 py-3 rounded-md hover:bg-red-600 transition-colors">
                        View All
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {bestSelling.map(product => <ProductCard key={product.id} product={product} />)}
                </div>
            </section>

            <section className="my-16">
                <div className="bg-black text-white p-10 rounded-md flex items-center justify-between">
                    <div className="md:w-1/2">
                        <p data-aos='fade-right' data-aos-delay='500' className="text-green-500 text-lg mb-2">Categories</p>
                        <h2 data-aos='fade-up' data-aos-delay='1000' className="text-2xl md:text-5xl font-bold mb-4">Enhance Your Music Experience</h2>
                        <div data-aos='fade-left' data-aos-delay='1500' className="flex items-center space-x-4 flex-col md:flex-row mr-20 gap-5">
                            <CountdownTimer data-aos='fade-left' data-aos-delay='1500' days="03" hours="23" minutes="19" seconds="56" />
                            <Link to={`/products?category=Electronics`} data-aos='fade-up' data-aos-delay='1700' className="font-semibold underline">Buy Now &rarr;</Link>
                        </div>
                    </div>
                    <div data-aos='fade-left' data-aos-delay='2000' className="hidden md:flex md:w-1/2">
                        <div className="w-full h-48 md:h-80 rounded-md">
                            <img src={ASSETS['bluthoot']} alt="" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="my-16">
                <div className="flex items-end justify-between mb-8 border-l-4 border-red-500 pl-4">
                    <div>
                        <p className="text-red-500 text-sm font-semibold">Our Products</p>
                        <h2 className="md:text-3xl text-l font-bold">Explore Our Products</h2>
                    </div>
                    <div className="hidden md:flex space-x-2">
                        <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowLeft /></button>
                        <button className="bg-gray-200 p-3 rounded-full hover:bg-gray-300"><FaArrowRight /></button>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {exploreProducts.map(product => <ProductCard key={product.id} product={product} />)}
                </div>
                <div className="text-center mt-10">
                    <button className="bg-red-500 text-white px-8 py-3 rounded-md hover:bg-red-600 transition-colors">
                        View All Products
                    </button>
                </div>
            </section>

            <section className="my-16 container mx-auto px-4">
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-5 h-10 bg-red-500 rounded-sm"></div>
                    <h3 className="text-red-500 font-semibold text-lg">Featured</h3>
                </div>
                <h2 className="text-4xl font-semibold mb-10">New Arrival</h2>

                <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-6 h-[1000px] md:h-[600px] lg:h-[600px]">
                    <div className="relative bg-black rounded-md overflow-hidden col-span-1 lg:col-span-2 row-span-1 lg:row-span-2 flex items-end p-8">
                        <img
                            data-aos='zoom-in' data-aos-delay='500'
                            className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-70"
                            src={ASSETS['psfive']}
                            alt="PS 5"
                        />
                        <div className="relative z-10 text-white flex flex-col justify-end h-full w-full">
                            <div>
                                <h3 data-aos='fade-down' data-aos-delay='700' className="text-2xl font-bold mb-2">PlayStation 5</h3>
                                <p data-aos='fade-right' data-aos-delay='1000' className="text-gray-300 text-sm mb-4">Black and White version of the PS5 coming out on sale.</p>
                            </div>
                            <Link data-aos='fade-up' data-aos-delay='1500' to={`/products?category=Electronics&sub=Gaming`} className="inline-block text-white font-medium border-b-2 border-white hover:border-gray-400 transition-colors w-fit">
                                Shop Now &rarr;
                            </Link>
                        </div>
                    </div>

                    <div className="relative bg-black rounded-md overflow-hidden col-span-1 lg:col-span-2 flex items-end p-8">
                        <img
                            data-aos='zoom-out' data-aos-delay='500'
                            className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-70"
                            src={ASSETS['woman']}
                            alt="Woman's Collection"
                        />
                        <div className="relative z-10 text-white flex flex-col justify-end h-full w-full">
                            <div>
                                <h3 data-aos='fade-down' data-aos-delay='700' className="text-2xl font-bold mb-2">Women's Collections</h3>
                                <p data-aos='fade-left' data-aos-delay='1000' className="text-gray-300 text-sm mb-4">Featured woman collections that give you another vibe.</p>
                            </div>
                            <Link data-aos='fade-up' data-aos-delay='1500' to={`/products?category=Woman's Fashion`} className="inline-block text-white font-medium border-b-2 border-white hover:border-gray-400 transition-colors w-fit">
                                Shop Now &rarr;
                            </Link>
                        </div>
                    </div>

                    <div className="relative bg-black rounded-md overflow-hidden col-span-1 flex items-end p-8">
                        <img
                            data-aos='zoom-in' data-aos-delay='500'
                            className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-70"
                            src={ASSETS['speaker']}
                            alt="Speaker"
                        />
                        <div className="relative z-10 text-white flex flex-col justify-end h-full w-full">
                            <div>
                                <h3 data-aos='fade-up' data-aos-delay='700' className="text-2xl font-bold mb-2">Speakers</h3>
                                <p data-aos='fade-right' data-aos-delay='1000' className="text-gray-300 text-sm mb-4">Amazon wireless speakers</p>
                            </div>
                            <Link to={`/products?category=Electronics&sub=Cameras`} data-aos='fade-left' data-aos-delay='1500' className="inline-block text-white font-medium border-b-2 border-white hover:border-gray-400 transition-colors w-fit">
                                Shop Now &rarr;
                            </Link>
                        </div>
                    </div>

                    <div className="relative bg-black rounded-md overflow-hidden col-span-1 flex items-end p-8">
                        <img
                            data-aos='zoom-out' data-aos-delay='500'
                            className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-70"
                            src={ASSETS['perfume']}
                            alt="Perfume"
                        />
                        <div className="relative z-10 text-white flex flex-col justify-end h-full w-full">
                            <div>
                                <h3 data-aos='fade-up' data-aos-delay='700' className="text-2xl font-bold mb-2">Perfume</h3>
                                <p data-aos='fade-left' data-aos-delay='1000' className="text-gray-300 text-sm mb-4">GUCCI INTENSE OUD EDP</p>
                            </div>
                            <Link to={`/products?category=Electronics&sub=beauty`} data-aos='fade-right' data-aos-delay='1500' className="inline-block text-white font-medium border-b-2 border-white hover:border-gray-400 transition-colors w-fit">
                                Shop Now &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </section>


            <section className="my-16">
                <div className="flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0 text-center">
                    <div data-aos='fade-up' data-aos-delay='2000' className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-3xl">📦</div>
                        <h4 className="font-semibold mt-4">FREE AND FAST DELIVERY</h4>
                        <p className="text-sm text-gray-500">Free delivery for all orders over $140</p>
                    </div>
                    <div data-aos='fade-up' data-aos-delay='2000' className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-3xl">📞</div>
                        <h4 className="font-semibold mt-4">24/7 CUSTOMER SERVICE</h4>
                        <p className="text-sm text-gray-500">Friendly 24/7 customer support</p>
                    </div>
                    <div data-aos='fade-up' data-aos-delay='2000' className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-3xl">🛡️</div>
                        <h4 className="font-semibold mt-4">MONEY BACK GUARANTEE</h4>
                        <p className="text-sm text-gray-500">We return money within 30 days</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;