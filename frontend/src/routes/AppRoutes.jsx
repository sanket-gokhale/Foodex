import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import UserRoutes from './UserRoutes';
import OwnerRoutes from './OwnerRoutes';
import DeliveryRoutes from './DeliveryRoutes';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const AppRoutes = () => {
    const { userdata } = useSelector(state => state.user);
    const navigate = useNavigate();

    useEffect(() => {
        // Enforce Authentication - Redirect to Login if userdata is empty
        if (!userdata) {
            navigate('/');
        }
    }, [userdata, navigate]);

    // Hide component while redirect evaluates
    if (!userdata) {
        return null;
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
            <Navbar />
            <main className="flex-1 w-full flex flex-col overflow-y-auto">
                <div className="flex-1">
                    {userdata.role === "user" && <UserRoutes />}
                    {userdata.role === "owner" && <OwnerRoutes />}
                    {userdata.role === "deliveryboy" && <DeliveryRoutes />}
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default AppRoutes;
