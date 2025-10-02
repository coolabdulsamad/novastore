// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ASSETS } from '../assets';
import { FaRegEyeSlash } from 'react-icons/fa';
import { IoEyeOutline } from 'react-icons/io5';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const updateUserId = useCartStore(state => state.updateUserId);

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    const handleLogin = (e) => {
        e.preventDefault();

        const storedUsers = JSON.parse(localStorage.getItem('users')) || [];

        const user = storedUsers.find(user => user.email === email && user.password === password);

        if (user) {
            toast.success("Login Successful!, Redirecting...", { id: "123" })
            setTimeout(() => {
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                updateUserId(user.id); 
                navigate('/');
            }, 1500);
        } else {
            toast.error("Invalid email or password.", { id: "123" });
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-18 py-5 md:py-0">
            <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen">
                <div className="hidden lg:block lg:w-1/2">
                    <img 
                        src={ASSETS['authimage']} 
                        alt="Shopping" 
                        className="w-full h-auto object-cover rounded-l-lg"
                    />
                </div>

                <div className="w-full lg:w-1/2 p-8 lg:p-16">
                    <div className="max-w-md mx-auto">
                        <h2 className="text-4xl font-semibold mb-2">Log in to Nova Store</h2>
                        <p className="text-gray-600 mb-8">Enter your details below</p>
                        
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div>
                                <input 
                                    type="text" 
                                    placeholder="Email or Phone Number" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" 
                                />
                            </div>
                            <div className="relative">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" 
                                />
                                <div className="absolute top-0.5 right-3 flex items-center h-full">
                                        <span onClick={togglePasswordVisibility} >
                                    {showPassword ? <FaRegEyeSlash className="text-gray-500 cursor-pointer" /> : <IoEyeOutline className="text-gray-500 cursor-pointer" />}
                                        </span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <button 
                                    type="submit" 
                                    className="w-1/2 bg-red-500 text-white px-6 py-3 rounded-sm font-semibold hover:bg-red-600 transition-colors"
                                >
                                    Log In
                                </button>
                                <Link to="#" className="text-red-500 font-medium hover:underline">
                                    Forget Password?
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;