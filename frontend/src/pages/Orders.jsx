import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Package, Calendar, Tag, ChevronRight, Box, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders/my-orders');
                setOrders(response.data);
            } catch (err) {
                console.error("Error fetching orders:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return (
        <div className="min-h-[70vh] flex items-center justify-center">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-primary-100 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-t-primary-600 rounded-full animate-spin"></div>
            </div>
        </div>
    );

    return (
        <div className="relative isolate min-h-screen">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary-200/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 -z-10 w-64 h-64 bg-indigo-200/10 blur-[80px] rounded-full"></div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <div className="flex items-center gap-3 text-primary-600 font-black text-sm uppercase tracking-[0.2em] mb-4">
                            <Box className="w-5 h-5" />
                            Acquisition History
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">Your Orders</h1>
                    </div>
                </div>

                {orders.length > 0 ? (
                    <div className="space-y-10">
                        {orders.map((order, idx) => (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass rounded-[3rem] overflow-hidden group hover:border-primary-200 transition-all duration-500"
                            >
                                {/* Order Header */}
                                <div className="bg-slate-50/50 backdrop-blur-md px-8 py-6 flex flex-wrap justify-between items-center gap-6 border-b border-slate-100">
                                    <div className="flex gap-12">
                                        <div>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Asset ID</p>
                                            <p className="font-black text-slate-900 tracking-tight">#ST-{order.id}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Timestamp</p>
                                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                                <Calendar className="w-4 h-4 text-primary-500" />
                                                {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Total Value</p>
                                            <p className="font-black text-primary-600 text-2xl tracking-tighter">${order.totalPrice.toLocaleString()}</p>
                                        </div>
                                        <div className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm ${order.status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' :
                                            order.status === 'SHIPPED' ? 'bg-indigo-100 text-indigo-600 border border-indigo-200' : 'bg-amber-100 text-amber-600 border border-amber-200'
                                            }`}>
                                            {order.status}
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="px-8 py-8 space-y-8 bg-white/30">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex gap-8 items-center">
                                            <div className="w-20 h-20 bg-white rounded-[1.5rem] flex items-center justify-center p-3 shadow-sm border border-slate-100 group-hover:scale-105 transition-transform overflow-hidden font-bold text-gray-300">
                                                {item.product.imageUrl ? (
                                                    <img src={item.product.imageUrl} alt="" className="w-full h-full object-contain" />
                                                ) : (
                                                    <Package className="w-10 h-10" />
                                                )}
                                            </div>
                                            <div className="flex-grow">
                                                <p className="text-xl font-black text-slate-900 mb-1">{item.product.name}</p>
                                                <p className="text-xs text-slate-400 uppercase font-black tracking-widest flex items-center gap-2">
                                                    <Tag className="w-3 h-3 text-primary-500" />
                                                    {item.product.brand} • {item.quantity} Unit(s)
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-black text-slate-400 mb-1 uppercase tracking-widest">Unit Price</p>
                                                <p className="font-black text-slate-900 text-lg">${(item.priceAtPurchase).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="px-8 py-4 bg-slate-50/30 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-primary-500" />
                                            Express Processing
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-primary-500" />
                                            Lifetime Record
                                        </div>
                                    </div>
                                    <button className="text-primary-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                                        View Details
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-32 glass rounded-[4rem] border-2 border-dashed border-slate-200"
                    >
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                            <Box className="w-12 h-12 text-slate-200" />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">No Order History</h3>
                        <p className="text-slate-500 text-lg mb-10 font-bold">Your journey with us starts with your first acquisition.</p>
                        <Link
                            to="/"
                            className="btn-primary inline-flex items-center gap-3"
                        >
                            Explore Collection
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Orders;
