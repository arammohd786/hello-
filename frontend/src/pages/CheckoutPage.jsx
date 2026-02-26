import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, placeOrder } from '../api/apiClient';

const CheckoutPage = ({ onCartUpdate }) => {
    const [cartItems, setCartItems] = useState([]);
    const [form, setForm] = useState({ address: '', couponCode: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getCart().then(res => setCartItems(res.data)).catch(console.error);
    }, []);

    const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        try {
            await placeOrder(form);
            setSuccess(true);
            onCartUpdate?.();
            setTimeout(() => navigate('/orders'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="container page" style={{ textAlign: 'center', paddingTop: '80px' }}>
                <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🎉</div>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>Order Placed!</h2>
                <p style={{ color: 'var(--text-muted)' }}>Redirecting to your orders…</p>
                <div className="spinner" style={{ marginTop: '20px' }} />
            </div>
        );
    }

    return (
        <div className="container page">
            <h1 className="page-title">📦 <span>Checkout</span></h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '28px', alignItems: 'start' }}>
                <div className="card" style={{ padding: '28px' }}>
                    <h3 style={{ fontWeight: '700', marginBottom: '24px' }}>Delivery Details</h3>

                    {error && <div className="alert alert-error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Delivery Address</label>
                            <textarea
                                id="checkout-address"
                                className="form-input"
                                rows={3}
                                placeholder="123 Main St, City, State - 400001"
                                value={form.address}
                                onChange={e => setForm({ ...form, address: e.target.value })}
                                required
                                style={{ resize: 'vertical' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Coupon Code <span style={{ color: 'var(--text-muted)', fontWeight: '400', textTransform: 'none' }}>(optional)</span></label>
                            <input
                                id="checkout-coupon"
                                type="text"
                                className="form-input"
                                placeholder="Enter coupon code"
                                value={form.couponCode}
                                onChange={e => setForm({ ...form, couponCode: e.target.value })}
                            />
                        </div>
                        <button
                            id="place-order-btn"
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '14px 28px' }}
                            disabled={loading}
                        >
                            {loading ? 'Placing Order…' : '🎯 Place Order'}
                        </button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="order-summary">
                    <h3 style={{ fontWeight: '700', marginBottom: '20px', fontSize: '1.1rem' }}>Your Order</h3>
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
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '12px' }}>
                        * Coupon discounts and loyalty points will be applied on confirmation.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
