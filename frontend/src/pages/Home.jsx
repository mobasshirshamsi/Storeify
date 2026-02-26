import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import api from '../api/axiosConfig';
import { Search, Filter, SlidersHorizontal, ChevronLeft, ChevronRight, X, Sparkles, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        name: '',
        brand: '',
        category: '',
        minPrice: '',
        maxPrice: '',
        page: 0,
        size: 8
    });
    const [totalPages, setTotalPages] = useState(0);
    const [showFilters, setShowFilters] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.name) params.append('name', filters.name);
            if (filters.brand) params.append('brand', filters.brand);
            if (filters.category) params.append('category', filters.category);
            if (filters.minPrice) params.append('minPrice', filters.minPrice);
            if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
            params.append('page', filters.page);
            params.append('size', filters.size);

            const response = await api.get(`/products?${params.toString()}`);
            setProducts(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            console.error("Error fetching products:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => fetchProducts(), 300);
        return () => clearTimeout(timer);
    }, [filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value, page: 0 }));
    };

    const clearFilters = () => {
        setFilters({
            name: '',
            brand: '',
            category: '',
            minPrice: '',
            maxPrice: '',
            page: 0,
            size: 8
        });
    };

    const categories = [
        "Laptops", "Audio", "Smart Home", "Apparel", "Kitchen", "Food", "Fitness"
    ];

    return (
        <div className="min-h-screen">
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-4xl font-black text-slate-900 mb-4">Featured Products</h2>
                    <div className="h-1.5 w-24 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-full"></div>
                </div>

                {/* Search and Filter Header */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="relative flex-grow group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="text"
                            name="name"
                            placeholder="Search for something amazing..."
                            className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-[2rem] shadow-sm focus:ring-4 focus:ring-primary-100 focus:border-primary-400 outline-none transition-all duration-300 text-lg"
                            value={filters.name}
                            onChange={handleFilterChange}
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-8 py-4 rounded-[2rem] font-black transition-all duration-300 shadow-lg ${showFilters
                            ? 'bg-slate-900 text-white shadow-slate-200'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-slate-100'
                            }`}
                    >
                        <SlidersHorizontal className="w-5 h-5" />
                        Filters
                    </button>
                </div>

                {/* Expanded Filters */}
                {showFilters && (
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                            <select
                                name="category"
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                                value={filters.category}
                                onChange={handleFilterChange}
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Brand</label>
                            <input
                                type="text"
                                name="brand"
                                placeholder="e.g. Apple, Nike"
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                                value={filters.brand}
                                onChange={handleFilterChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Price Range</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    name="minPrice"
                                    placeholder="Min"
                                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                                    value={filters.minPrice}
                                    onChange={handleFilterChange}
                                />
                                <span className="text-gray-400">-</span>
                                <input
                                    type="number"
                                    name="maxPrice"
                                    placeholder="Max"
                                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                                    value={filters.maxPrice}
                                    onChange={handleFilterChange}
                                />
                            </div>
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={clearFilters}
                                className="w-full flex items-center justify-center gap-2 py-2.5 text-gray-500 hover:text-red-500 font-bold transition-colors"
                            >
                                <X className="w-4 h-4" />
                                Clear Filters
                            </button>
                        </div>
                    </div>
                )}

                {/* Results Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="bg-white rounded-2xl h-96 animate-pulse border border-gray-100"></div>
                        ))}
                    </div>
                ) : products.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex justify-center items-center gap-4">
                                <button
                                    disabled={filters.page === 0}
                                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                                    className="p-3 rounded-xl bg-white border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <span className="text-gray-600 font-bold">
                                    Page {filters.page + 1} of {totalPages}
                                </span>
                                <button
                                    disabled={filters.page === totalPages - 1}
                                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                                    className="p-3 rounded-xl bg-white border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                        <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                        <p className="text-gray-500">Try adjusting your filters or search query</p>
                        <button
                            onClick={clearFilters}
                            className="mt-6 text-primary-600 font-bold hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
