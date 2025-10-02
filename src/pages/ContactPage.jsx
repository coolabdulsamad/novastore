// src/pages/ContactPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ContactPage = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Message sent successfully!", { id: "contactMessage" });
        e.target.reset();
    }
    return (
        <div className="container mx-auto px-4 md:px-16 py-8">
            <div className="text-sm text-gray-500 mb-8">
                <Link data-aos="fade-right" data-aos-delay="1000" to="/" className="hover:underline">Home</Link> / 
                <span data-aos="fade-down" data-aos-delay="1500" className="text-black font-medium"> Contact</span>
            </div>

            <div data-aos="zoom-out" data-aos-delay="1000" className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-1/3 p-8 border border-gray-200 rounded-md shadow-sm">
                    <div data-aos="fade-right" data-aos-delay="1500" className="flex items-center space-x-4 mb-6">
                        <div className="bg-red-500 text-white rounded-full p-3">
                            <FaPhoneAlt size={20} />
                        </div>
                        <h3 className="text-xl font-bold">Call To Us</h3>
                    </div>
                    <p data-aos="fade-up" data-aos-delay="1700" className="text-gray-600 mb-4">We are available 24/7, 7 days a week.</p>
                    <p data-aos="fade-up" data-aos-delay="2000" className="text-gray-600 mb-8">Phone: +8801611112222</p>
                    
                    <hr  data-aos="fade-right" data-aos-delay="2300" className="my-8" />

                    <div data-aos="fade-right" data-aos-delay="2500" className="flex items-center space-x-4 mb-6">
                        <div className="bg-red-500 text-white rounded-full p-3">
                            <FaEnvelope size={20} />
                        </div>
                        <h3 className="text-xl font-bold">Write To Us</h3>
                    </div>
                    <p data-aos="fade-up" data-aos-delay="2700" className="text-gray-600 mb-4">Fill out our form and we will contact you within 24 hours.</p>
                    <p data-aos="fade-up" data-aos-delay="2800" className="text-gray-600">Emails: customer@novastore.com</p>
                    <p data-aos="fade-up" data-aos-delay="2900" className="text-gray-600">Emails: support@novastore.com</p>
                </div>

                <div className="w-full lg:w-2/3 p-8 border border-gray-200 rounded-md shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <input 
                                data-aos="fade-left" data-aos-delay="500"
                                type="text" 
                                placeholder="Your Name *" 
                                className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" 
                                required 
                            />
                            <input
                                data-aos="fade-left" data-aos-delay="1000" 
                                type="email" 
                                placeholder="Your Email *" 
                                className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" 
                                required 
                            />
                            <input 
                             data-aos="fade-left" data-aos-delay="1500"
                                type="tel" 
                                placeholder="Your Phone" 
                                className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" 
                            />
                        </div>
                        <textarea 
                            data-aos="fade-up" data-aos-delay="2000"
                            placeholder="Your Message" 
                            rows="6" 
                            className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none resize-none"
                        ></textarea>
                        <div  data-aos="fade-left" data-aos-delay="3000" className="flex justify-end">
                            <button 
                                type="submit" 
                                className="bg-red-500 text-white px-8 py-3 rounded-sm font-semibold hover:bg-red-600 transition-colors"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;