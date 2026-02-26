import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts, getCategories, addToCart } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';

const CATEGORY_EMOJIS = { 'Pizza': '🍕', 'Cold Drinks': '🥤', 'Breads': '🍞' };

const HomePage = ({ onCartUpdate }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [addedItem, setAddedItem] = useState(null);
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        Promise.all([getProducts(), getCategories()])
            .then(([pRes, cRes]) => {
                setProducts(pRes.data);
                setCategories([{ id: 0, name: 'All' }, ...cRes.data]);
            })
            .finally(() => setLoading(false));
    }, []);

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category?.name === activeCategory);

    const handleAddToCart = async (product) => {
        if (!isAuthenticated) { navigate('/login'); return; }
        try {
            await addToCart({ productId: product.id, quantity: 1 });
            setAddedItem(product.id);
            onCartUpdate?.();
            setTimeout(() => setAddedItem(null), 1500);
        } catch (e) {
            alert(e.response?.data?.error || 'Failed to add to cart');
        }
    };

    return (
        <div>
            {/* Hero */}
            <section className="hero">
                <h1 className="hero-title">
                    🔥 Fresh Food,<br /><span style={{ background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Delivered Fast</span>
                </h1>
                <p className="hero-subtitle">
                    Browse our handpicked selection of Pizza, Cold Drinks & Breads — order in seconds!
                </p>
                {!isAuthenticated && (
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', position: 'relative' }}>
                        <a href="/register" className="btn btn-primary">Get Started →</a>
                        <a href="/login" className="btn btn-outline">Sign In</a>
                    </div>
                )}
            </section>

            <div className="container page">
                {/* Category Tabs */}
                <div className="category-tabs">
                    {categories.map(c => (
                        <button
                            key={c.id}
                            id={`cat-tab-${c.name.replace(/\s+/g, '-').toLowerCase()}`}
                            className={`cat-tab ${activeCategory === c.name ? 'active' : ''}`}
                            onClick={() => setActiveCategory(c.name)}
                        >
                            {CATEGORY_EMOJIS[c.name] || '🛍️'} {c.name}
                        </button>
                    ))}
                </div>

                {/* Products */}
                {loading ? (
                    <div className="spinner" />
                ) : filteredProducts.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '60px', fontSize: '1.1rem' }}>
                        No products found. Check back soon! 🕐
                    </p>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="card product-card fade-up">
                                <div className="product-img">
                                    {product.imageUrl
                                        ? <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        : CATEGORY_EMOJIS[product.category?.name] || '🛍️'}
                                </div>
                                <div className="product-body">
                                    <div className="product-name">{product.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                                        {product.brand && <span>{product.brand} · </span>}
                                        <span className="badge badge-blue">{product.category?.name}</span>
                                    </div>
                                    <div className="product-meta">
                                        <span className="product-price">₹{product.price}</span>
                                        <span className="product-stock">
                                            {product.stock > 0
                                                ? <span className="badge badge-green">In Stock</span>
                                                : <span className="badge badge-orange">Out of Stock</span>}
                                        </span>
                                    </div>
                                    <button
                                        id={`add-to-cart-${product.id}`}
                                        className="btn btn-primary"
                                        style={{ width: '100%', justifyContent: 'center' }}
                                        onClick={() => handleAddToCart(product)}
                                        disabled={product.stock === 0}
                                    >
                                        {addedItem === product.id ? '✅ Added!' : '🛒 Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;
