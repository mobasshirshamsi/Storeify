import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { Shield, Truck, RotateCcw, Plus, Minus, ShoppingCart, ArrowLeft, Star, Zap, CreditCard, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addingToCart, setAddingToCart] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
            } catch (err) {
                console.error("Error fetching product details:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login', { state: { from: { pathname: `/product/${id}` } } });
            return;
        }
        setAddingToCart(true);
        try {
            await api.post(`/cart/add?productId=${id}&quantity=${quantity}`);
            // Success animation or toast could go here
        } catch (err) {
            console.error("Failed to add to cart");
        } finally {
            setAddingToCart(false);
        }
    };

    if (loading) return (
        <div className="min-h-[70vh] flex items-center justify-center">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-primary-100 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-t-primary-600 rounded-full animate-spin"></div>
            </div>
        </div>
    );

    if (!product) return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
            <div className="w-24 h-24 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center">
                <Package className="w-12 h-12" />
            </div>
            <div className="text-center">
                <h2 className="text-3xl font-black text-slate-900 mb-2">Product Not Found</h2>
                <p className="text-slate-500">The product you are looking for doesn't exist or has been removed.</p>
            </div>
            <button onClick={() => navigate('/')} className="btn-primary">Return to Store</button>
        </div>
    );

    return (
        <div className="relative isolate">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary-200/20 blur-[100px] rounded-full"></div>
            <div className="absolute top-1/2 left-0 -z-10 w-64 h-64 bg-indigo-200/10 blur-[80px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <button
                    onClick={() => navigate(-1)}
                    className="group inline-flex items-center gap-2 text-slate-400 hover:text-primary-600 transition-all mb-12 font-bold px-4 py-2 rounded-xl hover:bg-white/50 backdrop-blur-sm"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Collection
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Left: Product Showcase */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="sticky top-32"
                    >
                        <div className="glass aspect-square rounded-[3rem] p-12 lg:p-20 flex items-center justify-center overflow-hidden group">
                            <motion.img
                                layoutId={`product-img-${id}`}
                                src={product.imageUrl || 'https://via.placeholder.com/600x600?text=No+Image'}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>

                    {/* Right: Product Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-600 mb-6 w-fit">
                            <Zap className="w-3 h-3 fill-primary-600" />
                            {product.category}
                        </div>

                        <div className="flex items-center gap-3 text-slate-400 font-black text-sm uppercase tracking-[0.2em] mb-3">
                            {product.brand} Collection
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-6 mb-10">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price</span>
                                <div className="flex items-baseline gap-3">
                                    <span className="text-5xl font-black text-primary-600 tracking-tighter">${product.price.toLocaleString()}</span>
                                    <span className="text-slate-300 line-through text-xl font-bold">${(product.price * 1.2).toLocaleString()}</span>
                                </div>
                            </div>
                            <div className="h-12 w-px bg-slate-200"></div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Stock Status</span>
                                <div className={`flex items-center gap-2 font-black ${product.stock > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                    <div className={`w-2 h-2 rounded-full animate-pulse ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                    {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-500 text-xl leading-relaxed mb-12 font-medium">
                            {product.description || "Experience perfection redefined. This product is designed for those who demand excellence in every detail."}
                        </p>

                        {/* Purchase Section */}
                        <div className="glass-dark p-8 rounded-[3rem] shadow-2xl flex flex-col gap-8">
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="flex items-center bg-slate-800 rounded-2xl p-1.5 border border-slate-700 w-full sm:w-auto">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="p-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all disabled:opacity-30"
                                        disabled={quantity <= 1}
                                    >
                                        <Minus className="w-5 h-5" />
                                    </button>
                                    <span className="w-16 text-center font-black text-white text-2xl tracking-tighter">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                                        className="p-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all disabled:opacity-30"
                                        disabled={quantity >= product.stock}
                                    >
                                        <Plus className="w-5 h-5" />
                                    </button>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    disabled={addingToCart || product.stock === 0}
                                    className="w-full h-16 bg-primary-600 text-white rounded-2xl px-10 font-black text-lg hover:bg-primary-500 hover:scale-[1.02] shadow-xl shadow-primary-900/20 active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                                >
                                    {addingToCart ? (
                                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <ShoppingCart className="w-6 h-6" />
                                            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                                        </>
                                    )}
                                </button>
                            </div>
                            <div className="flex items-center justify-between text-slate-400 text-xs font-bold px-4 border-t border-slate-800 pt-6">
                                <div className="flex items-center gap-2">
                                    <Truck className="w-4 h-4 text-primary-500" />
                                    Free Shipping
                                </div>
                                <div className="flex items-center gap-2">
                                    <CreditCard className="w-4 h-4 text-primary-500" />
                                    Secure Checkout
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
