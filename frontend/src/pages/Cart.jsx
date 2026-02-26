import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Package, CreditCard, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);
    const navigate = useNavigate();

    const fetchCartItems = async () => {
        try {
            const response = await api.get('/cart');
            setCartItems(response.data);
        } catch (err) {
            console.error("Error fetching cart:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    const updateQuantity = async (id, newQuantity) => {
        if (newQuantity < 1) return;
        try {
            await api.put(`/cart/update/${id}?quantity=${newQuantity}`);
            fetchCartItems();
        } catch (err) {
            console.error("Failed to update quantity");
        }
    };

    const removeItem = async (id) => {
        try {
            await api.delete(`/cart/remove/${id}`);
            fetchCartItems();
        } catch (err) {
            console.error("Failed to remove item");
        }
    };

    const handlePlaceOrder = async () => {
        setPlacingOrder(true);
        try {
            await api.post('/orders/place');
            navigate('/orders');
        } catch (err) {
            console.error(err.response?.data?.message || "Failed to place order");
        } finally {
            setPlacingOrder(false);
        }
    };

    const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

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
            <div className="absolute top-0 left-0 -z-10 w-96 h-96 bg-primary-200/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 -z-10 w-64 h-64 bg-indigo-200/10 blur-[80px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <div className="flex items-center gap-3 text-primary-600 font-black text-sm uppercase tracking-[0.2em] mb-4">
                            <ShoppingBag className="w-5 h-5" />
                            Your Selection
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
                    </div>
                    <div className="text-slate-400 font-bold text-lg">
                        {cartItems.length} {cartItems.length === 1 ? 'Object' : 'Objects'} Reserved
                    </div>
                </div>

                {cartItems.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            <AnimatePresence mode='popLayout'>
                                {cartItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="glass p-6 md:p-8 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center group relative overflow-hidden"
                                    >
                                        <div className="w-32 h-32 md:w-40 md:h-40 bg-white/50 backdrop-blur-md rounded-[2rem] flex items-center justify-center p-6 shrink-0 group-hover:bg-white transition-colors">
                                            <img
                                                src={item.product.imageUrl || 'https://via.placeholder.com/200'}
                                                alt={item.product.name}
                                                className="max-h-full max-w-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <Link to={`/product/${item.product.id}`}>
                                                <h3 className="text-2xl font-black text-slate-900 hover:text-primary-600 transition-colors mb-2">
                                                    {item.product.name}
                                                </h3>
                                            </Link>
                                            <p className="text-slate-400 font-black uppercase tracking-widest text-xs mb-4">{item.product.brand}</p>
                                            <p className="text-3xl font-black text-slate-900 tracking-tighter">${item.product.price.toLocaleString()}</p>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center bg-slate-100/50 rounded-2xl p-1.5 border border-slate-200 backdrop-blur-sm">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2.5 hover:bg-white text-slate-400 hover:text-slate-900 rounded-xl transition-all active:scale-90"
                                                >
                                                    <Minus className="w-5 h-5" />
                                                </button>
                                                <span className="w-10 text-center font-black text-xl text-slate-900 tracking-tighter">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2.5 hover:bg-white text-slate-400 hover:text-slate-900 rounded-xl transition-all active:scale-90"
                                                >
                                                    <Plus className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-4 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
                                            >
                                                <Trash2 className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Summary Panel */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-1"
                        >
                            <div className="glass-dark p-10 rounded-[3rem] shadow-2xl sticky top-32 text-white">
                                <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
                                    <Zap className="w-6 h-6 text-primary-400" />
                                    Checkout
                                </h2>
                                <div className="space-y-5 mb-10 pb-10 border-b border-slate-700/50">
                                    <div className="flex justify-between text-slate-400 font-bold">
                                        <span>Subtotal</span>
                                        <span className="text-white">${total.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 font-bold">
                                        <span>Logistics</span>
                                        <span className="text-primary-400 uppercase text-xs font-black tracking-widest">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 font-bold">
                                        <span>Estimated Tax</span>
                                        <span className="text-white">$0.00</span>
                                    </div>
                                    <div className="pt-4 flex justify-between items-end">
                                        <span className="text-slate-400 font-black uppercase tracking-widest text-xs mb-1">Total Investment</span>
                                        <span className="text-4xl font-black text-white tracking-tighter">${total.toLocaleString()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handlePlaceOrder}
                                    disabled={placingOrder}
                                    className="w-full bg-primary-600 text-white h-16 rounded-[1.5rem] font-black text-lg hover:bg-primary-500 hover:scale-[1.02] shadow-xl shadow-primary-900/40 active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                                >
                                    {placingOrder ? (
                                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            Complete Order
                                            <ArrowRight className="w-6 h-6" />
                                        </>
                                    )}
                                </button>

                                <div className="mt-8 flex flex-col gap-4">
                                    <div className="flex items-center gap-3 text-slate-400 text-xs font-bold">
                                        <ShieldCheck className="w-4 h-4 text-primary-400" />
                                        Biometric Secured Checkout
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400 text-xs font-bold">
                                        <CreditCard className="w-4 h-4 text-primary-400" />
                                        Multiple Payment Methods
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-32 glass rounded-[4rem] border-2 border-dashed border-slate-200"
                    >
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-12 h-12 text-slate-200" />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Your Bag is Empty</h3>
                        <p className="text-slate-500 text-lg mb-10 font-bold">The next big thing is waiting for you.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="btn-primary"
                        >
                            Start Exploring
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Cart;
