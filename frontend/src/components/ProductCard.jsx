import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, ArrowRight, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group glass rounded-[2.5rem] overflow-hidden hover:border-primary-200 transition-all duration-500 h-full flex flex-col"
        >
            <div className="relative h-72 overflow-hidden bg-white/50 backdrop-blur-md">
                <img
                    src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
                    alt={product.name}
                    className="w-full h-full object-contain p-10 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-600 shadow-sm border border-white/50">
                    {product.brand}
                </div>
                <div className="absolute top-6 right-6 bg-slate-900/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-sm border border-white/10">
                    {product.category}
                </div>
                {product.stock < 5 && product.stock > 0 && (
                    <div className="absolute bottom-6 left-6 bg-red-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase shadow-lg shadow-red-200">
                        Limited Stock
                    </div>
                )}
            </div>

            <div className="p-8 flex flex-col grow">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-primary-600 transition-colors">
                        {product.name}
                    </h3>
                </div>

                <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-bold bg-slate-100/50 px-3 py-1.5 rounded-xl">
                        <Package className="w-4 h-4 text-primary-500" />
                        Availability: {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-500 text-sm font-black">
                        <Star className="w-4 h-4 fill-amber-500" />
                        4.9
                    </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-6 pt-6 border-t border-slate-100/50">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Price</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tight">${product.price.toLocaleString()}</p>
                    </div>
                    <Link
                        to={`/product/${product.id}`}
                        className="w-14 h-14 flex items-center justify-center rounded-2xl bg-slate-900 text-white hover:bg-primary-600 transition-all active:scale-90 shadow-xl shadow-slate-200 group-hover:shadow-primary-100"
                    >
                        <ArrowRight className="w-7 h-7" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
