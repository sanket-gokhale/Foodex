import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Auth Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgetPassword from "./pages/auth/ForgetPassword";

// Main Dashboard (Handles Dynamic Route Groups based on role)
import AppRoutes from "./routes/AppRoutes";

export const serverUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";

const App = () => {
  return (
    <>
    <Routes>
        {/* Authentication Options */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />

        {/* Dynamic Route Handled Inside AppRoutes */}
        <Route path="/home/*" element={<AppRoutes />} />
    </Routes>
    <ToastContainer 
        position="bottom-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
        theme="colored"
    />
    </>
  );
};

export default App;