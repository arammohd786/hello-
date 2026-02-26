import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ cartCount }) => {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">🍕 RetailOrder</Link>

            <div className="navbar-links">
                <NavLink to="/" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`} end>
                    Menu
                </NavLink>

                {isAuthenticated ? (
                    <>
                        <div className="cart-badge-wrap">
                            <NavLink to="/cart" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
                                🛒 Cart
                            </NavLink>
                            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                        </div>
                        <NavLink to="/orders" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
                            Orders
                        </NavLink>
                        {isAdmin && (
                            <NavLink to="/admin" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
                                Admin
                            </NavLink>
                        )}
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>👋 {user?.name?.split(' ')[0]}</span>
                        <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>Login</NavLink>
                        <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
