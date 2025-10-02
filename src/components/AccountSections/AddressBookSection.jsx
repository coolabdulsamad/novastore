// src/components/AccountSections/AddressBookSection.jsx
import React, { useState } from 'react';
import axios from 'axios';

const AddressBookSection = ({ addresses, setAddresses, api_url }) => {
    const [newAddress, setNewAddress] = useState({
        street: '', city: '', state: '', zipCode: '', isDefault: false
    });
    
    const handleAddAddress = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(api_url, newAddress);
            setAddresses([...addresses, res.data]);
            setNewAddress({ street: '', city: '', state: '', zipCode: '', isDefault: false });
            alert('New address added!');
        } catch (error) {
            console.error('Error adding address:', error);
        }
    };
    
    return (
        <div className="p-8 border border-gray-200 rounded-md shadow-sm">
            <h2 className="text-2xl font-semibold text-red-500 mb-6">Address Book</h2>
            
            <form onSubmit={handleAddAddress} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Street" value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                    <input type="text" placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                    <input type="text" placeholder="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                    <input type="text" placeholder="ZIP Code" value={newAddress.zipCode} onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })} className="w-full px-4 py-3 bg-gray-100 rounded-sm" required />
                </div>
                <div className="flex items-center space-x-2">
                    <input type="checkbox" checked={newAddress.isDefault} onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })} />
                    <label>Set as default</label>
                </div>
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-sm hover:bg-green-600">Add Address</button>
            </form>

            <h3 className="text-xl font-semibold mb-4">Saved Addresses</h3>
            {addresses.length === 0 ? (
                <p>No addresses saved.</p>
            ) : (
                <ul className="space-y-4">
                    {addresses.map(addr => (
                        <li key={addr.id} className="p-4 border border-gray-200 rounded-md">
                            <p>{addr.street}, {addr.city}, {addr.state} {addr.zipCode}</p>
                            {addr.isDefault && <span className="text-sm font-bold text-red-500"> (Default)</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default AddressBookSection;