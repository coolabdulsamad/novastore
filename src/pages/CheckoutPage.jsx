// src/pages/CheckoutPage.jsx
import React, { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { FaTrashAlt, FaDollarSign, FaCcMastercard } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';
import { RiVisaLine } from 'react-icons/ri';
import { SiAmericanexpress } from 'react-icons/si';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
    const cart = useCartStore(state => state.cart);
    const clearCart = useCartStore(state => state.clearCart);
    const navigate = useNavigate();
    
    // State for payment method
    const [paymentMethod, setPaymentMethod] = useState('bank');

    // Calculate cart totals
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 0 : 0; // Free shipping
    const total = subtotal + shipping;

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (!loggedInUser) {
            toast.error('Please log in to place an order.', {id:"123"})
            navigate('/login');
            return;
        }

        if (cart.length === 0) {
            toast.error('Your cart is empty. Please add items before placing an order.')
            navigate('/shop');
            return;
        }

        const newOrder = {
            id: Date.now(), // Use timestamp as a unique ID
            userId: loggedInUser.id,
            date: new Date().toISOString(),
            status: 'Processing',
            items: cart.map(item => ({
                id: item.id,
                quantity: item.quantity,
                color: item.color,
                size: item.size
            })),
            total: total
        };

        try {
            const storedOrders = JSON.parse(localStorage.getItem(`orders_${loggedInUser.id}`)) || [];
            const updatedOrders = [...storedOrders, newOrder];
            localStorage.setItem(`orders_${loggedInUser.id}`, JSON.stringify(updatedOrders));
            
            clearCart();
            alert('Order placed successfully!');
            navigate(`/orders/${newOrder.id}`); // Navigate to the new order details page
        } catch (error) {
            console.error("Failed to save order to localStorage:", error);
            alert('Failed to place order. Please try again.');
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-16 py-8">
            <div className="text-sm text-gray-500 mb-8">
                <Link to="/account" className="hover:underline">Account</Link> / 
                <Link to="/cart" className="hover:underline"> View Cart</Link> / 
                <span className="text-black"> Checkout</span>
            </div>

            <h2 className="text-3xl font-semibold mb-8">Billing Details</h2>

            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Billing Details Form */}
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-1">
                            <input type="text" placeholder="First Name*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                        </div>
                        <div className="col-span-1">
                            <input type="text" placeholder="Last Name*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                        </div>
                    </div>
                    <input type="text" placeholder="Company Name" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    <input type="text" placeholder="Street Address*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                    <input type="text" placeholder="Apartment, floor, etc. (optional)" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    <input type="text" placeholder="Town/City*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                    <input type="tel" placeholder="Phone Number*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                    <input type="email" placeholder="Email Address*" className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" required />
                    
                    <div className="flex items-center space-x-2">
                        <input type="checkbox" id="save-info" className="form-checkbox text-red-500 rounded-sm" />
                        <label htmlFor="save-info" className="text-sm">Save this information for faster check-out next time</label>
                    </div>
                    
                </div>

                {/* Cart Summary and Payment */}
                <div className="space-y-8">
                    {/* Order Summary */}
                    <div>
                        {cart.length > 0 ? (
                            cart.map(item => (
                                <div key={item.uniqueId} className="flex justify-between items-center mb-4">
                                    <div className="flex items-center space-x-4">
                                        <img src={item.images[0]} alt={item.name} className="w-12 h-12 object-contain" />
                                        <span>{item.name}</span>
                                    </div>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-center text-gray-500">Your cart is empty.</p>
                        )}
                    </div>
                    
                    {/* Cart Totals */}
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-300 pb-4">
                            <span>Shipping:</span>
                            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between font-bold">
                            <span>Total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Payment Options */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <input 
                                    type="radio" 
                                    id="bank" 
                                    name="payment-method" 
                                    value="bank"
                                    checked={paymentMethod === 'bank'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="form-radio text-red-500 rounded-full" 
                                />
                                <label htmlFor="bank" className="font-semibold">Bank</label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RiVisaLine className='text-blue-950 h-5 w-5' />
                                <FaCcMastercard className='text-red-700 h-5 w-5' />
                                <SiAmericanexpress className='text-yellow-500 h-5 w-5' />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input 
                                type="radio" 
                                id="cash" 
                                name="payment-method" 
                                value="cash"
                                checked={paymentMethod === 'cash'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="form-radio text-red-500 rounded-full" 
                            />
                            <label htmlFor="cash" className="font-semibold">Cash on delivery</label>
                        </div>
                    </div>
                    
                    {/* Coupon and Place Order */}
                    <div className="flex items-center space-x-4">
                        <input type="text" placeholder="Coupon Code" className="flex-grow border border-gray-300 px-4 py-3 rounded-sm focus:outline-none" />
                        <button type="button" className="bg-red-500 text-white px-6 py-3 rounded-sm hover:bg-red-600 transition-colors">
                            Apply Coupon
                        </button>
                    </div>

                    <button type="submit" className="w-full bg-red-500 text-white py-3 rounded-sm hover:bg-red-600 font-semibold">
                        Place Order
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CheckoutPage;