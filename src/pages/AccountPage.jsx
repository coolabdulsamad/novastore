// src/pages/AccountPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import MyProfileSection from '../components/AccountSections/MyProfileSection';
import AddressBookSection from '../components/AccountSections/AddressBookSection';
import MyPaymentOptionsSection from '../components/AccountSections/MyPaymentOptionsSection';
import MyOrdersSection from '../components/AccountSections/MyOrdersSection';
import MyCancellationsSection from '../components/AccountSections/MyCancellationsSection';
import MyWishlistSection from '../components/AccountSections/MyWishlistSection';
import toast from 'react-hot-toast';

const ACCOUNT_API_URL = 'https://68d16ac1e6c0cbeb39a4be59.mockapi.io/profiles/1'; // Replace with your profile URL
const ADDRESS_API_URL = 'https://68d16ac1e6c0cbeb39a4be59.mockapi.io/addresses'; // Replace with your addresses URL
const PAYMENT_API_URL = 'https://68d15c06e6c0cbeb39a48a88.mockapi.io/paymentOptions'; // Replace with your payments URL

const AccountPage = () => {
    const [activeSection, setActiveSection] = useState('My Profile');
    const [profileData, setProfileData] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const profileRes = await axios.get(ACCOUNT_API_URL);
                setProfileData(profileRes.data);
                
                const addressRes = await axios.get(ADDRESS_API_URL);
                setAddresses(addressRes.data);

                const paymentRes = await axios.get(PAYMENT_API_URL);
                setPayments(paymentRes.data);

                setLoading(false);
                toast.success('Account data loaded successfully!', { id: "loadAccountData" });
            } catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);
                toast.error('Failed to load account data.', { id: "loadAccountData" });
            }
        };

        fetchData();
    }, []);

    const handleUpdateProfile = async (updatedData) => {
        try {
            const res = await axios.put(ACCOUNT_API_URL, updatedData);
            setProfileData(res.data);
            toast.success('Profile updated successfully!', { id: "updateProfile" });
        } catch (error) {
            console.error("Error updating profile:", error, {id: "updateProfile"});
            toast.error('Failed to update profile.', { id: "updateProfile" });
        }
    };
    
    const renderSection = () => {
        if (loading) {
            return <div className="p-8 text-center text-gray-500">Loading...</div>;
        }

        switch (activeSection) {
            case 'My Profile':
                return <MyProfileSection profileData={profileData} onUpdate={handleUpdateProfile} />;
            case 'Address Book':
                return <AddressBookSection addresses={addresses} setAddresses={setAddresses} api_url={ADDRESS_API_URL} />;
            case 'My Payment Options':
                return <MyPaymentOptionsSection payments={payments} setPayments={setPayments} api_url={PAYMENT_API_URL} />;
            case 'My Returns':
                return <MyOrdersSection />;
            case 'My Cancellations':
                return <MyCancellationsSection />;
            case 'Wishlist':
                return <MyWishlistSection />;
            default:
                return <MyProfileSection profileData={profileData} onUpdate={handleUpdateProfile} />;
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-16 py-8">
            <div className="text-sm text-gray-500 mb-8 flex justify-between items-center">
                <span>
                    <Link to="/" className="hover:underline">Home</Link> / 
                    <span className="text-black font-medium"> My Account</span>
                </span>
                <span className="text-gray-600">Welcome! <span className="text-red-500 font-semibold">{profileData ? `${profileData.firstName} ${profileData.lastName}` : 'Guest'}</span></span>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation */}
                <aside className="w-full lg:w-1/4 p-4 lg:p-0">
                    <h3 className="font-semibold text-lg mb-4">Manage My Account</h3>
                    <ul className="space-y-2 mb-6">
                        {['My Profile', 'Address Book', 'My Payment Options'].map(section => (
                            <li key={section}>
                                <button onClick={() => setActiveSection(section)} className={`w-full text-left font-semibold ${activeSection === section ? 'text-red-500' : 'text-gray-600 hover:text-black'}`}>
                                    {section}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <h3 className="font-semibold text-lg mb-4">My Orders</h3>
                    <ul className="space-y-2 mb-6">
                        {['My Returns', 'My Cancellations'].map(section => (
                            <li key={section}>
                                <button onClick={() => setActiveSection(section)} className={`w-full text-left font-semibold ${activeSection === section ? 'text-red-500' : 'text-gray-600 hover:text-black'}`}>
                                    {section}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <h3 className="font-semibold text-lg mb-4">My Wishlist</h3>
                    <ul className="space-y-2 mb-6">
                        <li>
                            <button onClick={() => setActiveSection('Wishlist')} className={`w-full text-left font-semibold ${activeSection === 'Wishlist' ? 'text-red-500' : 'text-gray-600 hover:text-black'}`}>
                                Wishlist
                            </button>
                        </li>
                    </ul>
                </aside>
                <main className="w-full lg:w-3/4">
                    {renderSection()}
                </main>
            </div>
        </div>
    );
};

export default AccountPage;