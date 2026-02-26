import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { LayoutDashboard, ShoppingBag, ClipboardList, Package, DollarSign, ArrowRight } from 'lucide-react';
import ManageProducts from './ManageProducts';
import ManageOrders from './ManageOrders';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        revenue: 0,
    });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const products = await api.get('/products?size=1000');
                const orders = await api.get('/orders');
                const revenue = orders.data.reduce((acc, order) => acc + order.totalPrice, 0);
                setStats({
                    totalProducts: products.data.totalElements,
                    totalOrders: orders.data.length,
                    revenue: revenue
                });
            } catch (err) {
                console.error("Error fetching admin stats:", err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="flex min-h-[calc(100vh-4rem)] bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-100 hidden md:block">
                <div className="p-6">
                    <nav className="space-y-2">
                        <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-primary-600 bg-primary-50 rounded-xl font-bold transition-all">
                            <LayoutDashboard className="w-5 h-5" />
                            Overview
                        </Link>
                        <Link to="/admin/products" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-primary-600 hover:bg-gray-50 rounded-xl font-medium transition-all">
                            <ShoppingBag className="w-5 h-5" />
                            Manage Products
                        </Link>
                        <Link to="/admin/orders" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-primary-600 hover:bg-gray-50 rounded-xl font-medium transition-all">
                            <ClipboardList className="w-5 h-5" />
                            View Orders
                        </Link>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow p-8">
                <Routes>
                    <Route index element={
                        <>
                            <h1 className="text-3xl font-black text-gray-900 mb-8">Admin Overview</h1>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                                        <ShoppingBag className="w-6 h-6" />
                                    </div>
                                    <p className="text-gray-400 font-bold uppercase tracking-tight text-xs mb-1">Total Products</p>
                                    <p className="text-3xl font-black text-gray-900">{stats.totalProducts}</p>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
                                        <Package className="w-6 h-6" />
                                    </div>
                                    <p className="text-gray-400 font-bold uppercase tracking-tight text-xs mb-1">Total Orders</p>
                                    <p className="text-3xl font-black text-gray-900">{stats.totalOrders}</p>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-4">
                                        <DollarSign className="w-6 h-6" />
                                    </div>
                                    <p className="text-gray-400 font-bold uppercase tracking-tight text-xs mb-1">Total Revenue</p>
                                    <p className="text-3xl font-black text-gray-900">${stats.revenue.toLocaleString()}</p>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8 rounded-3xl text-white shadow-xl shadow-primary-100">
                                    <h3 className="text-2xl font-bold mb-2">Inventory Control</h3>
                                    <p className="opacity-80 mb-6">Manage your product catalog, update stock, and add new categories to the store.</p>
                                    <Link to="/admin/products" className="inline-flex items-center gap-2 bg-white text-primary-600 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                                        Manage Inventory
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Recent Orders</h3>
                                    <p className="text-gray-500 mb-6">Track and update the status of incoming customer orders in real-time.</p>
                                    <Link to="/admin/orders" className="inline-flex items-center gap-2 text-primary-600 font-bold hover:underline">
                                        View all orders
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>
                        </>
                    } />
                    <Route path="products" element={<ManageProducts />} />
                    <Route path="orders" element={<ManageOrders />} />
                </Routes>
            </div>
        </div>
    );
};

export default AdminDashboard;
