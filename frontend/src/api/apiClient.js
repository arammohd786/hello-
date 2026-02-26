import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth APIs
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

// Product APIs
export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const getCategories = () => api.get('/categories');

// Cart APIs
export const getCart = () => api.get('/cart');
export const addToCart = (data) => api.post('/cart/add', data);
export const removeFromCart = (itemId) => api.delete(`/cart/remove/${itemId}`);

// Order APIs
export const placeOrder = (data) => api.post('/orders/place', data);
export const getMyOrders = () => api.get('/orders/my');
export const reorder = (orderId) => api.post(`/orders/reorder/${orderId}`);

// Admin APIs
export const adminCreateProduct = (data) => api.post('/admin/products', data);
export const adminUpdateProduct = (id, data) => api.put(`/admin/products/${id}`, data);
export const adminDeleteProduct = (id) => api.delete(`/admin/products/${id}`);
export const adminGetOrders = () => api.get('/admin/orders');
export const adminUpdateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status`, null, { params: { status } });
export const adminGetLowStock = (threshold = 5) => api.get('/admin/products/low-stock', { params: { threshold } });

export default api;
