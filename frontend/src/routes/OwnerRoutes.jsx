import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/owner/Dashboard';

const OwnerRoutes = () => {
  return (
    <Routes>
      <Route path="/*" element={<Dashboard />} />
    </Routes>
  );
};

export default OwnerRoutes;
