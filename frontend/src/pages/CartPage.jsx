import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCart, removeFromCart, addToCart } from '../api/apiClient';

const CATEGORY_EMOJIS = { 'Pizza': '🍕', 'Cold Drinks': '🥤', 'Breads': '🍞' };

const CartPage = ({ onCartUpdate }) => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const res = await getCart();
            setCartItems(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCart(); }, []);

    const handleRemove = async (itemId) => {
        await removeFromCart(itemId);
        fetchCart();
        onCartUpdate?.();
    };

    const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    if (loading) return <div className="spinner" />;

    return (
        <div className="container page">
            <h1 className="page-title">🛒 Your <span>Cart</span></h1>

            {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 0' }}>
                    <p style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '24px' }}>Your cart is empty</p>
                    <Link to="/" className="btn btn-primary">Browse Menu →</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '28px', alignItems: 'start' }}>
                    {/* Cart Items */}
                    <div className="card">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-emoji">
                                    {CATEGORY_EMOJIS[item.product?.category?.name] || '🛍️'}
                                </div>
                                <div className="cart-item-info">
                                    <div className="cart-item-name">{item.product.name}</div>
                                    <div className="cart-item-price">₹{(item.product.price * item.quantity).toFixed(2)}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>₹{item.product.price} × {item.quantity}</div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                                    <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem' }}>×{item.quantity}</span>
                                    <button
                                        id={`remove-cart-${item.id}`}
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleRemove(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="order-summary">
                        <h3 style={{ fontWeight: '700', marginBottom: '20px', fontSize: '1.1rem' }}>Order Summary</h3>
                        {cartItems.map(item => (
                            <div key={item.id} className="order-row">
                                <span style={{ color: 'var(--text-muted)' }}>{item.product.name} ×{item.quantity}</span>
                                <span>₹{(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="order-row order-total">
                            <span>Total</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <button
                            id="proceed-checkout"
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
