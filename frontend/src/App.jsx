import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import AdminPage from './pages/AdminPage';
import { getCart } from './api/apiClient';
import { useAuth } from './context/AuthContext';

const AppInner = () => {
    const [cartCount, setCartCount] = useState(0);
    const { isAuthenticated } = useAuth();

    const refreshCartCount = async () => {
        if (!isAuthenticated) { setCartCount(0); return; }
        try {
            const res = await getCart();
            setCartCount(res.data.length);
        } catch { setCartCount(0); }
    };

    useEffect(() => { refreshCartCount(); }, [isAuthenticated]);

    return (
        <BrowserRouter>
            <Navbar cartCount={cartCount} />
            <Routes>
                <Route path="/" element={<HomePage onCartUpdate={refreshCartCount} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cart" element={
                    <ProtectedRoute><CartPage onCartUpdate={refreshCartCount} /></ProtectedRoute>
                } />
                <Route path="/checkout" element={
                    <ProtectedRoute><CheckoutPage onCartUpdate={refreshCartCount} /></ProtectedRoute>
                } />
                <Route path="/orders" element={
                    <ProtectedRoute><OrderHistoryPage onCartUpdate={refreshCartCount} /></ProtectedRoute>
                } />
                <Route path="/admin" element={
                    <ProtectedRoute><AdminPage /></ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
};

export default AppInner;
