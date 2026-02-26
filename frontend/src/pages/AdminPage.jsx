import React, { useEffect, useState } from 'react';
import {
    adminGetOrders, adminUpdateOrderStatus,
    adminCreateProduct, adminGetLowStock, getCategories
} from '../api/apiClient';

const AdminPage = () => {
    const [orders, setOrders] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeTab, setActiveTab] = useState('orders');
    const [loading, setLoading] = useState(true);
    const [productForm, setProductForm] = useState({ name: '', categoryId: '', brand: '', price: '', stock: '', packaging: '', imageUrl: '' });
    const [productMsg, setProductMsg] = useState('');

    useEffect(() => {
        Promise.all([adminGetOrders(), adminGetLowStock(5), getCategories()])
            .then(([oRes, lsRes, cRes]) => {
                setOrders(oRes.data);
                setLowStock(lsRes.data);
                setCategories(cRes.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleStatusChange = async (orderId, status) => {
        await adminUpdateOrderStatus(orderId, status);
        setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
    };

    const handleProductCreate = async (e) => {
        e.preventDefault();
        try {
            await adminCreateProduct({ ...productForm, price: parseFloat(productForm.price), stock: parseInt(productForm.stock), categoryId: parseInt(productForm.categoryId) });
            setProductMsg('✅ Product created successfully!');
            setProductForm({ name: '', categoryId: '', brand: '', price: '', stock: '', packaging: '', imageUrl: '' });
        } catch (err) {
            setProductMsg('❌ ' + (err.response?.data?.error || 'Failed to create product'));
        }
    };

    if (loading) return <div className="spinner" />;

    return (
        <div className="container page">
            <h1 className="page-title">⚙️ Admin <span>Dashboard</span></h1>

            {/* Tabs */}
            <div className="category-tabs" style={{ marginBottom: '28px' }}>
                {['orders', 'products', 'inventory'].map(tab => (
                    <button key={tab} className={`cat-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                        {{ orders: '📦 Orders', products: '➕ Add Product', inventory: '📊 Low Stock' }[tab]}
                    </button>
                ))}
            </div>

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {orders.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No orders yet.</p> : orders.map(order => (
                        <div key={order.id} className="card" style={{ padding: '18px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                                <div>
                                    <strong>Order #{order.id}</strong>
                                    <span style={{ color: 'var(--text-muted)', marginLeft: '10px', fontSize: '0.85rem' }}>{order.user?.name} — ₹{order.totalAmount}</span>
                                </div>
                                <select
                                    value={order.status}
                                    onChange={e => handleStatusChange(order.id, e.target.value)}
                                    style={{ background: 'var(--bg-elevated)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 12px', fontFamily: 'var(--font)' }}
                                >
                                    {['PENDING', 'CONFIRMED', 'DELIVERED', 'CANCELLED'].map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            {order.address && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>📍 {order.address}</p>}
                        </div>
                    ))}
                </div>
            )}

            {/* Add Product Tab */}
            {activeTab === 'products' && (
                <div className="card" style={{ padding: '32px', maxWidth: '600px' }}>
                    <h3 style={{ fontWeight: '700', marginBottom: '24px' }}>Add New Product</h3>
                    {productMsg && <div className={`alert ${productMsg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{productMsg}</div>}
                    <form onSubmit={handleProductCreate}>
                        {[
                            { key: 'name', label: 'Product Name', placeholder: 'e.g. Margherita Pizza' },
                            { key: 'brand', label: 'Brand', placeholder: 'e.g. Dominos' },
                            { key: 'price', label: 'Price (₹)', placeholder: '299.00', type: 'number' },
                            { key: 'stock', label: 'Stock Quantity', placeholder: '50', type: 'number' },
                            { key: 'packaging', label: 'Packaging', placeholder: 'e.g. Box, Bottle' },
                            { key: 'imageUrl', label: 'Image URL', placeholder: 'https://...' },
                        ].map(field => (
                            <div key={field.key} className="form-group">
                                <label>{field.label}</label>
                                <input type={field.type || 'text'} className="form-input" placeholder={field.placeholder}
                                    value={productForm[field.key]}
                                    onChange={e => setProductForm({ ...productForm, [field.key]: e.target.value })}
                                    required={!['brand', 'packaging', 'imageUrl'].includes(field.key)} />
                            </div>
                        ))}
                        <div className="form-group">
                            <label>Category</label>
                            <select className="form-input" value={productForm.categoryId}
                                onChange={e => setProductForm({ ...productForm, categoryId: e.target.value })} required>
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            ➕ Add Product
                        </button>
                    </form>
                </div>
            )}

            {/* Low Stock Tab */}
            {activeTab === 'inventory' && (
                <div>
                    <h3 style={{ fontWeight: '700', marginBottom: '20px' }}>⚠️ Low Stock Products (≤5 units)</h3>
                    {lowStock.length === 0 ? (
                        <div className="alert alert-success">All products have sufficient stock! 🎉</div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {lowStock.map(p => (
                                <div key={p.id} className="card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontWeight: '600' }}>{p.name}</span>
                                    <span className="badge badge-orange">Stock: {p.stock}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminPage;
