// src/components/AccountSections/MyProfileSection.jsx
import React, { useState, useEffect } from 'react';

const MyProfileSection = ({ profileData, onUpdate }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
    });

    useEffect(() => {
        if (profileData) {
            setFormData({
                firstName: profileData.firstName || '',
                lastName: profileData.lastName || '',
                email: profileData.email || '',
                address: profileData.address || '',
            });
        }
    }, [profileData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
    };

    return (
        <div className="p-8 border border-gray-200 rounded-md shadow-sm">
            <h2 className="text-2xl font-semibold text-red-500 mb-6">Edit Your Profile</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">First Name</label>
                        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Last Name</label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Address</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 bg-gray-100 rounded-sm focus:outline-none" />
                    </div>
                </div>
                
                {/* Password Changes form section can be added here */}
                
                <div className="flex justify-end space-x-4 pt-6">
                    <button type="button" className="px-6 py-3 rounded-sm text-gray-600 hover:text-black font-semibold">
                        Cancel
                    </button>
                    <button type="submit" className="bg-red-500 text-white px-6 py-3 rounded-sm hover:bg-red-600 font-semibold">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MyProfileSection;