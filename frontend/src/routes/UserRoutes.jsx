import React from 'react';
import { Routes, Route } from 'react-router-dom';

import UserDashbord from '../pages/user/UserDashbord';
import Cart from '../pages/user/Cart';
import Checkout from '../pages/user/Checkout';
import Orders from '../pages/user/Orders';

const UserRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserDashbord />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/*" element={<UserDashbord />} />
    </Routes>
  );
};

export default UserRoutes;
