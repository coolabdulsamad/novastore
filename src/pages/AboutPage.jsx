// src/pages/AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaTruck, FaHeadphones, FaMoneyBillWave } from 'react-icons/fa';
import { ASSETS } from '../assets';

const AboutPage = () => {
    return (
        <div className="container mx-auto px-4 md:px-14 py-5">
            {/* Breadcrumb Navigation */}
            <div className="text-sm text-gray-500 mb-0.1">
                <Link data-aos="fade-right" data-aos-delay="1000" to="/" className="hover:underline">Home</Link> / 
                <span data-aos="fade-down" data-aos-delay="500" className="text-black font-medium"> About</span>
            </div>

            {/* Our Story Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                <div className="space-y-6">
                    <h2 data-aos="fade-down" data-aos-delay="500" className="text-4xl font-semibold">Our Story</h2>
                    <p data-aos="fade-right" data-aos-delay="1000" className="text-gray-700">
                        Launched in 2015, Nova Store is an African premier online shopping
                        marketplace with an active presence in Australia. Supported
                        by wide range of tailored marketing, data and service solutions,
                        Nova Store has 10,500 sellers and 300 brands and serves 3
                        million customers across the region.
                    </p>
                    <p data-aos="fade-up" data-aos-delay="1500" className="text-gray-700">
                        Nova Store has more than 1 Million products to offer, growing at a
                        very fast rate. Exclusive offers a diverse selection of products
                        ranging from consumer.
                    </p>
                </div>
                <div>
                    <img data-aos="fade-left" data-aos-delay="2000" src={ASSETS['SideImage']} alt="Our Story" className="w-full h-auto rounded-md" />
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
                <div data-aos="zoom-in-left" data-aos-delay="2000" className="flex flex-col items-center justify-center p-6 border border-gray-300 rounded-md text-center hover:bg-red-500 hover:text-white transition-colors duration-300">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4">
                        <span className="text-white text-3xl font-bold">10k</span>
                    </div>
                    <h3 className="text-2xl font-bold">10.5k</h3>
                    <p className="text-sm">Sellers active on our site</p>
                </div>
                <div data-aos="zoom-out" data-aos-delay="2000" className="flex flex-col items-center justify-center p-6 border border-gray-300 rounded-md text-center hover:bg-red-500 hover:text-white transition-colors duration-300">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4">
                        <span className="text-white text-3xl font-bold">33k</span>
                    </div>
                    <h3 className="text-2xl font-bold">33k</h3>
                    <p className="text-sm">Monthly product sale</p>
                </div>
                <div data-aos="zoom-in-left" data-aos-delay="2000" className="flex flex-col items-center justify-center p-6 border border-gray-300 rounded-md text-center hover:bg-red-500 hover:text-white transition-colors duration-300">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4">
                        <span className="text-white text-3xl font-bold">45k</span>
                    </div>
                    <h3 className="text-2xl font-bold">45.5k</h3>
                    <p className="text-sm">Customers active on our site</p>
                </div>
                <div data-aos="zoom-out" data-aos-delay="2000" className="flex flex-col items-center justify-center p-6 border border-gray-300 rounded-md text-center hover:bg-red-500 hover:text-white transition-colors duration-300">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4">
                        <span className="text-white text-3xl font-bold">25k</span>
                    </div>
                    <h3 className="text-2xl font-bold">25k</h3>
                    <p className="text-sm">Annual gross sale on our site</p>
                </div>
            </div>

            {/* Our Team Section */}
            <div className="text-center mb-12">
                <h2 data-aos="fade-right" data-aos-delay="2500" className="text-4xl font-semibold">Our Team</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {/* Team Member 1 */}
                <div className="flex flex-col items-center text-center p-4">
                    <img data-aos="fade-down" data-aos-delay="2700" src={ASSETS['about1']} alt="Tom Cruise" className="w-100 h-100 md:w-50 md:h-50 rounded-md mb-4 object-cover" />
                    <h3 data-aos="fade-right" data-aos-delay="2800" className="text-4xl md:text-2xl font-bold">Tom Cruise</h3>
                    <p data-aos="fade-up" data-aos-delay="2900" className="text-gray-600 text-2xl md:text-sm">Founder & Chairman</p>
                    <div data-aos="fade-left" data-aos-delay="3000" className="flex space-x-4 mt-2">
                        <a href="#" className="text-gray-500 hover:text-black"><FaTwitter size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaInstagram size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaLinkedin size={20} /></a>
                    </div>
                </div>
                {/* Team Member 2 */}
                <div className="flex flex-col items-center text-center p-4">
                    <img data-aos="fade-down" data-aos-delay="2700" src={ASSETS['about2']} alt="Emma Watson" className="w-100 h-100 md:w-50 md:h-50 rounded-md mb-4 object-cover" />
                    <h3 data-aos="fade-right" data-aos-delay="2800" className="text-4xl md:text-2xl font-bold">Emma Watson</h3>
                    <p data-aos="fade-up" data-aos-delay="2900" className="text-gray-600 text-2xl md:text-sm">Managing Director</p>
                    <div data-aos="fade-left" data-aos-delay="3000" className="flex space-x-4 mt-2">
                        <a href="#" className="text-gray-500 hover:text-black"><FaTwitter size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaInstagram size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaLinkedin size={20} /></a>
                    </div>
                </div>
                {/* Team Member 3 */}
                <div className="flex flex-col items-center text-center p-4">
                    <img data-aos="fade-down" data-aos-delay="2700" src={ASSETS['about3']} alt="Will Smith" className="w-100 h-100 md:w-50 md:h-50 rounded-md mb-4 object-cover" />
                    <h3 data-aos="fade-right" data-aos-delay="2800" className="text-4xl md:text-2xl font-bold">Will Smith</h3>
                    <p data-aos="fade-up" data-aos-delay="2900" className="text-gray-600 text-2xl md:text-sm">Product Designer</p>
                    <div data-aos="fade-left" data-aos-delay="3000" className="flex space-x-4 mt-2">
                        <a href="#" className="text-gray-500 hover:text-black"><FaTwitter size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaInstagram size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-black"><FaLinkedin size={20} /></a>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div data-aos="fade-up" data-aos-delay="2500" className="flex flex-col items-center p-8">
                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                        <FaTruck size={40} className="text-black" />
                    </div>
                    <h3 className="text-xl font-bold">FREE AND FAST DELIVERY</h3>
                    <p className="text-sm text-gray-600">Free delivery for all orders over $140</p>
                </div>
                <div data-aos="fade-up" data-aos-delay="2500" className="flex flex-col items-center p-8">
                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                        <FaHeadphones size={40} className="text-black" />
                    </div>
                    <h3 className="text-xl font-bold">24/7 CUSTOMER SERVICE</h3>
                    <p className="text-sm text-gray-600">Friendly 24/7 customer support</p>
                </div>
                <div data-aos="fade-up" data-aos-delay="2500" className="flex flex-col items-center p-8">
                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                        <FaMoneyBillWave size={40} className="text-black" />
                    </div>
                    <h3 className="text-xl font-bold">MONEY BACK GUARANTEE</h3>
                    <p className="text-sm text-gray-600">We return money within 30 days</p>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;