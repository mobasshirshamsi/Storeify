import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, Package, ShoppingBag, ShieldCheck } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-[100] border-b border-white/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3 active:scale-95 transition-transform group">
                            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200 group-hover:rotate-12 transition-transform">
                                <ShoppingBag className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black tracking-tight text-slate-900 underline-offset-8 decoration-primary-500 hover:underline">
                                Storeify
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-6">
                        <Link to="/" className="hidden sm:block text-slate-600 hover:text-primary-600 font-bold transition-colors">
                            Explore
                        </Link>

                        {user ? (
                            <>
                                {!isAdmin() && (
                                    <Link to="/cart" className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-primary-600 transition-all active:scale-90">
                                        <ShoppingCart className="w-6 h-6" />
                                        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                                    </Link>
                                )}
                                <Link to="/orders" className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-primary-600 transition-all active:scale-90">
                                    <Package className="w-6 h-6" />
                                </Link>
                                {isAdmin() && (
                                    <Link to="/admin" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl hover:bg-slate-800 transition-all font-bold shadow-lg shadow-slate-200">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>Admin Control</span>
                                    </Link>
                                )}
                                <div className="flex items-center gap-3 border-l border-slate-200 pl-4 sm:pl-6 ml-2 sm:ml-4">
                                    <div className="hidden lg:flex flex-col items-end">
                                        <span className="text-slate-900 font-black text-sm">{user.username}</span>
                                        <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{isAdmin() ? 'Administrator' : 'Premium Member'}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-90 shadow-sm shadow-red-100"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2 sm:gap-4">
                                <Link to="/login" className="btn-ghost font-bold">
                                    Sign In
                                </Link>
                                <Link to="/register" className="btn-primary font-bold shadow-xl shadow-primary-100">
                                    Join Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
