import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DeliveryDashboard from '../pages/delivery/Dashboard';
import AssignedOrders from '../pages/delivery/AssignedOrders';

const DeliveryRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DeliveryDashboard />} />
      <Route path="/dashboard" element={<DeliveryDashboard />} />
      <Route path="/assigned-orders" element={<AssignedOrders />} />
    </Routes>
  );
};

export default DeliveryRoutes;
