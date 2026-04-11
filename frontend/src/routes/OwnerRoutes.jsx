import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Dashboard = lazy(() => import('../pages/owner/Dashboard'));

const OwnerRoutes = () => {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div></div>}>
      <Routes>
        <Route path="/*" element={<Dashboard />} />
      </Routes>
    </Suspense>
  );
};

export default OwnerRoutes;
