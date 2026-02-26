import React from 'react';
import { ShoppingBag, Sparkles, ShieldCheck, Zap, Package, Truck, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
            {/* Background Orbs */}
            <div className="absolute top-0 -left-20 w-72 h-72 bg-primary-400/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-primary-600/10 rounded-full blur-[150px] -z-10 animate-pulse delay-700"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-100 bg-primary-50/50 text-primary-700 text-sm font-bold mb-8 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>Premium Global Marketplace</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 drop-shadow-sm leading-tight">
                        Elegance in Every <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-primary-500 to-indigo-600 leading-tight">
                            Category Defined.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg lg:text-xl text-slate-600 mb-10 leading-relaxed">
                        Discover a curated collection of world-class products.
                        From high-end tech to lifestyle essentials, experience quality without compromise.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                        <button className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
                            Shop All Products
                            <Zap className="w-5 h-5" />
                        </button>
                        <button className="btn-ghost border border-slate-200 backdrop-blur-sm text-lg px-8 py-4">
                            New Arrivals
                        </button>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-slate-100"
                >
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-primary-100 text-primary-600 mb-4 shadow-sm">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Authenticity Guaranteed</h3>
                        <p className="text-sm text-slate-500">100% genuine products with manufacturer warranty</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 mb-4 shadow-sm">
                            <ShoppingBag className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Global Curation</h3>
                        <p className="text-sm text-slate-500">Only the finest brands selected by our specialists</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-amber-100 text-amber-600 mb-4 shadow-sm">
                            <Truck className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Priority Logistics</h3>
                        <p className="text-sm text-slate-500">Tracked worldwide shipping with secure priority handling</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
