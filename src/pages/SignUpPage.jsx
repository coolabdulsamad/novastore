import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaRegEyeSlash } from 'react-icons/fa';
import { ASSETS } from '../assets';
import { IoEyeOutline } from 'react-icons/io5';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';

const SignUpPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const updateUserId = useCartStore(state => state.updateUserId);

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    const validateForm = () => {
        const newErrors = {};
        if (!name) {
            newErrors.name = 'Name is required.';
        }
        if (!email) {
            newErrors.email = 'Email is required.';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email address is invalid.';
        }
        if (!password) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignUp = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = storedUsers.some(user => user.email === email);

        if (userExists) {
            toast.error("An account with this email already exists. Please log in or use a different email.", { id: "123"})
            return;
        }

        const newUser = { 
            id: Date.now(),
            name, 
            email, 
            password 
        };
        const updatedUsers = [...storedUsers, newUser];
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
                   toast.success("Account created successfully! You can now log in.", { id: "123"})
            setTimeout(() => {
                localStorage.setItem('loggedInUser', JSON.stringify(newUser));
                updateUserId(newUser.id);
                
                navigate('/login');
            }, 1500);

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
                        <h2 className="text-4xl font-semibold mb-2">Create an account</h2>
                        <p className="text-gray-600 mb-8">Enter your details below</p>
                        
                        <form onSubmit={handleSignUp} className="space-y-6">
                            <div>
                                <input 
                                    type="text" 
                                    placeholder="Name" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none"
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <input 
                                    type="email" 
                                    placeholder="Email or Phone Number" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none"
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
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
                                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                            </div>
                            
                            <button 
                                type="submit" 
                                className="w-full bg-red-500 text-white px-6 py-3 rounded-sm font-semibold hover:bg-red-600 transition-colors"
                            >
                                Create Account
                            </button>
                            
                            <button 
                                type="button" 
                                className="w-full flex items-center justify-center space-x-2 bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-sm font-semibold hover:bg-gray-50 transition-colors"
                            >
                                <FaGoogle size={20} />
                                <span>Sign up with Google</span>
                            </button>
                        </form>
                        
                        <div className="mt-8 text-center">
                            <span className="text-gray-600">Already have account?</span>
                            <Link to="/login" className="text-black ml-2 hover:underline">Log in</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;