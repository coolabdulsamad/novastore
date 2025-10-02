// src/pages/OrderPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../assets';
import { RiListOrdered2 } from 'react-icons/ri';
import toast from 'react-hot-toast';

const OrderPage = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = () => {
            const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
            if (!loggedInUser) {
                setIsLoading(false);
                return;
            }

            try {
                const storedOrders = JSON.parse(localStorage.getItem(`orders_${loggedInUser.id}`)) || [];
                setOrders(storedOrders.sort((a, b) => new Date(b.date) - new Date(a.date)));
            } catch (error) {
                console.error("Failed to load orders from localStorage:", error);
                setOrders([]);
            } finally {
                setIsLoading(false);
                toast.success("Orders loaded successfully!", { id: "loadOrders" });
            }
        };

        fetchOrders();
    }, []);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-12 flex justify-center items-center">
                <p className="text-gray-600">Loading orders...</p>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center flex flex-col items-center">
                <img src={ASSETS['empty-cart']} alt="Empty" className="w-64 h-auto mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-gray-800">No orders placed yet!</h2>
                <p className="text-gray-600 mt-2">
                    Looks like you haven't made a purchase. Browse our shop to find great deals!
                </p>
                <Link to="/shop" className="mt-6 px-6 py-3 bg-red-500 text-white rounded-md font-semibold hover:bg-red-600 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:px-16">
            <div className="text-sm text-gray-500 mb-8">
                <Link to="/" className="hover:underline">Orders</Link> / <span className="capitalize"></span>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold mb-8">My Orders</h1>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 bg-gray-50">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-bold text-gray-700">
                        <div className="hidden md:block">Order ID</div>
                        <div>Date</div>
                        <div className="hidden md:block">Status</div>
                        <div>Total Items</div>
                    </div>
                </div>
                <div>
                    {orders.map(order => (
                        <Link key={order.id} to={`/orders/${order.id}`} className="block p-4 md:p-6 border-b border-gray-200 hover:bg-gray-100 transition-colors">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                                <div className="text-sm font-mono text-gray-600 hidden md:block">#{order.id}</div>

                                <div className="text-sm text-gray-600 font-semibold md:font-normal">
                                    {new Date(order.date).toLocaleDateString()}
                                    <span className="md:hidden block text-xs font-semibold mt-1">
                                        <span className={`
                                        ${order.status === 'Delivered' ? 'text-green-600' :
                                                order.status === 'Shipped' ? 'text-blue-600' :
                                                    'text-yellow-600'
                                            }`}>
                                            Status: {order.status}
                                        </span>
                                    </span>
                                </div>
                                <div className={`text-sm font-semibold hidden md:block ${order.status === 'Delivered' ? 'text-green-600' :
                                        order.status === 'Shipped' ? 'text-blue-600' :
                                            'text-yellow-600'
                                    }`}>
                                    {order.status}
                                </div>
                                <div className="text-sm text-gray-600">{order.items.length}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OrderPage;