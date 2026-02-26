import React, { useEffect, useState } from 'react';
import { getMyOrders, reorder } from '../api/apiClient';

const STATUS_COLORS = {
    PENDING: 'badge-orange',
    CONFIRMED: 'badge-blue',
    DELIVERED: 'badge-green',
    CANCELLED: 'badge badge-orange',
};

const OrderHistoryPage = ({ onCartUpdate }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reorderingId, setReorderingId] = useState(null);

    useEffect(() => {
        getMyOrders()
            .then(res => setOrders(res.data))
            .finally(() => setLoading(false));
    }, []);

    const handleReorder = async (orderId) => {
        setReorderingId(orderId);
        try {
            await reorder(orderId);
            onCartUpdate?.();
            alert('Items added to cart from your previous order! 🛒');
        } catch (e) {
            alert(e.response?.data?.error || 'Reorder failed');
        } finally {
            setReorderingId(null);
        }
    };

    if (loading) return <div className="spinner" />;

    return (
        <div className="container page">
            <h1 className="page-title">📋 Order <span>History</span></h1>

            {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 0' }}>
                    <p style={{ fontSize: '4rem', marginBottom: '20px' }}>📦</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>No orders yet — start shopping!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {orders.map(order => (
                        <div key={order.id} className="card order-card fade-up">
                            <div className="order-header">
                                <div>
                                    <span className="order-id">Order #{order.id}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '12px' }}>
                                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </span>
                                </div>
                                <span className={`badge ${STATUS_COLORS[order.status] || 'badge-blue'}`}>{order.status}</span>
                            </div>

                            <ul className="order-items-list">
                                {order.items?.map(item => (
                                    <li key={item.id}>
                                        {item.product?.name} × {item.quantity}
                                        <span style={{ float: 'right' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>

                            {order.discountAmount > 0 && (
                                <div style={{ fontSize: '0.85rem', color: 'var(--success)', marginBottom: '8px' }}>
                                    🎫 Coupon <strong>{order.couponCode}</strong> — saved ₹{order.discountAmount}
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                                <div style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>
                                    Total: ₹{order.totalAmount}
                                </div>
                                <button
                                    id={`reorder-${order.id}`}
                                    className="btn btn-ghost btn-sm"
                                    onClick={() => handleReorder(order.id)}
                                    disabled={reorderingId === order.id}
                                >
                                    {reorderingId === order.id ? '⏳ Adding…' : '🔄 Reorder'}
                                </button>
                            </div>

                            {order.address && (
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                                    📍 {order.address}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;
