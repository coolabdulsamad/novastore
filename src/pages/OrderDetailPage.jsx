// src/pages/OrderDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import OrderTracker from '../components/OrderTracker';
import { getProducts } from '../api/products';
import toast from 'react-hot-toast';

const OrderDetailPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [orderedProducts, setOrderedProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrderDetails = async () => {
            const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
            if (!loggedInUser) {
                navigate('/login');
                return;
            }

            try {
                const storedOrders = JSON.parse(localStorage.getItem(`orders_${loggedInUser.id}`)) || [];
                const foundOrder = storedOrders.find(o => o.id === parseInt(orderId));

                if (!foundOrder) {
                    setError("Order not found.");
                    setIsLoading(false);
                    toast.error("Order not found.");
                    return;
                }
                setOrder(foundOrder);

                const allProducts = await getProducts();
                
                const detailedItems = foundOrder.items.map(item => {
                    const productDetail = allProducts.find(p => p.id === item.id);
                    return { ...item, ...productDetail };
                });
                
                setOrderedProducts(detailedItems);
            } catch (err) {
                console.error("Failed to load order details:", err);
                setError("Failed to load order details. Please try again later.");
                toast.error("Failed to load order details. Please try again later.");
            } finally {
                setIsLoading(false);
                toast.success("Order details loaded successfully!", { id: "loadOrderDetails" });
            }
        };

        fetchOrderDetails();
    }, [orderId, navigate]);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-12 flex justify-center items-center">
                <p className="text-gray-600">Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Order Not Found</h2>
                <p className="text-gray-600 mt-2">{error}</p>
                <button 
                    onClick={() => navigate('/orders')} 
                    className="mt-6 px-6 py-3 bg-red-500 text-white rounded-md font-semibold hover:bg-red-600 transition-colors"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:px-16">
            <div className="text-sm text-gray-500 mb-8">
                <Link to="/orders" className="hover:underline">Orders</Link> / <span className="capitalize">orderdetails</span> / <span>{order.id}</span>
            </div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl md:text-4xl font-semibold">Order Details</h1>
                <span className={`text-xl font-bold ${
                    order.status === 'Delivered' ? 'text-green-600' :
                    order.status === 'Shipped' ? 'text-blue-600' :
                    'text-yellow-600'
                }`}>
                    {order.status}
                </span>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="mb-6 border-b pb-4">
                    <p className="text-sm text-gray-500">Order ID: <span className="font-mono text-gray-700">#{order.id}</span></p>
                    <p className="text-sm text-gray-500">Date Placed: <span className="font-semibold text-gray-700">{new Date(order.date).toLocaleDateString()}</span></p>
                </div>
                
                <OrderTracker status={order.status} />

                <h2 className="text-2xl font-semibold mt-8 mb-4">Items in Order</h2>
                <ul className="space-y-4">
                    {orderedProducts.map(item => (
                        <li key={item.uniqueId} className="flex items-center space-x-4 p-4 border rounded-lg">
                            <img src={item.images?.[0]} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                            <div className="flex-1">
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                <p className="text-sm text-gray-600">Color: {item.color}</p>
                                <p className="text-sm text-gray-600">Size: {item.size}</p>
                            </div>
                            <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default OrderDetailPage;