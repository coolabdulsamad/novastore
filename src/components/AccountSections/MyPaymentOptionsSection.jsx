// src/components/AccountSections/MyPaymentOptionsSection.jsx
import React, { useState } from 'react';
import axios from 'axios';

const MyPaymentOptionsSection = ({ payments, setPayments, api_url }) => {
    const [newPayment, setNewPayment] = useState({
        cardName: '', cardNumber: '', expirationDate: '', isDefault: false
    });
    
    const handleAddPayment = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(api_url, newPayment);
            setPayments([...payments, res.data]);
            setNewPayment({ cardName: '', cardNumber: '', expirationDate: '', isDefault: false });
            alert('New payment option added!');
        } catch (error) {
            console.error('Error adding payment:', error);
        }
    };
    
    return (
        <div className="p-8 border border-gray-200 rounded-md shadow-sm">
            <h2 className="text-2xl font-semibold text-red-500 mb-6">My Payment Options</h2>
            
            <form onSubmit={handleAddPayment} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Card Name" value={newPayment.cardName} onChange={(e) => setNewPayment({ ...newPayment, cardName: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                    <input type="text" placeholder="Card Number" value={newPayment.cardNumber} onChange={(e) => setNewPayment({ ...newPayment, cardNumber: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                    <input type="text" placeholder="MM/YY" value={newPayment.expirationDate} onChange={(e) => setNewPayment({ ...newPayment, expirationDate: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                </div>
                <div className="flex items-center space-x-2">
                    <input type="checkbox" checked={newPayment.isDefault} onChange={(e) => setNewPayment({ ...newPayment, isDefault: e.target.checked })} />
                    <label>Set as default</label>
                </div>
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-sm hover:bg-green-600">Add Payment Option</button>
            </form>

            <h3 className="text-xl font-semibold mb-4">Saved Payment Options</h3>
            {/* Conditional check to prevent the error */}
            {Array.isArray(payments) && payments.length === 0 ? (
                <p>No payment options saved.</p>
            ) : (
                <ul className="space-y-4">
                    {/* The error occurred on this line */}
                    {Array.isArray(payments) && payments.map(pay => (
                        <li key={pay.id} className="p-4 border border-gray-200 rounded-md">
                            <p>Card Ending in ****{pay.cardNumber.slice(-4)}</p>
                            {pay.isDefault && <span className="text-sm font-bold text-red-500"> (Default)</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyPaymentOptionsSection;