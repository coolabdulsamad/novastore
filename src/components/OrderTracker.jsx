// src/components/OrderTracker.jsx
import React from 'react';
import { FaCheckCircle, FaTruck, FaBox, FaHome } from 'react-icons/fa';

const OrderTracker = ({ status }) => {
    const statuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentStatusIndex = statuses.indexOf(status);

    const getIcon = (stepStatus) => {
        if (stepStatus === 'Processing') return <FaBox className="text-xl" />;
        if (stepStatus === 'Shipped') return <FaTruck className="text-xl" />;
        if (stepStatus === 'Out for Delivery') return <FaHome className="text-xl" />;
        if (stepStatus === 'Delivered') return <FaCheckCircle className="text-xl" />;
    };

    return (
        <div className="flex justify-between items-center mb-8 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10" />
            <div className="absolute top-1/2 left-0 h-1 bg-red-500 -z-10" style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }} />
            
            {statuses.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                    <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                        ${index <= currentStatusIndex ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-500'}
                    `}>
                        {getIcon(step)}
                    </div>
                    <p className={`text-xs mt-2 text-center transition-colors duration-300 font-semibold ${index <= currentStatusIndex ? 'text-black' : 'text-gray-500'}`}>
                        {step}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default OrderTracker;