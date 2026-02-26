import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Smartphone, Lock, User as UserIcon, AlertCircle, ArrowRight, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(username, password);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-[90vh] flex items-center justify-center p-6 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary-200/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-indigo-200/20 blur-[100px] rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full glass p-10 md:p-12 rounded-[3.5rem] shadow-2xl relative"
            >
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 text-white rounded-[2rem] mb-8 shadow-xl shadow-primary-200"
                    >
                        <Smartphone className="w-10 h-10" />
                    </motion.div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Welcome Back</h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Access your elite collective</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600"
                    >
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span className="text-xs font-black uppercase tracking-tight">{error}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Identity</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-6 flex items-center text-slate-400 group-focus-within:text-primary-600 transition-colors">
                                <UserIcon className="w-5 h-5" />
                            </span>
                            <input
                                type="text"
                                required
                                className="block w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-bold placeholder:text-slate-300"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Credential</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-6 flex items-center text-slate-400 group-focus-within:text-primary-600 transition-colors">
                                <Lock className="w-5 h-5" />
                            </span>
                            <input
                                type="password"
                                required
                                className="block w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-bold placeholder:text-slate-300"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-16 bg-slate-900 text-white rounded-[1.5rem] font-black text-lg hover:bg-primary-600 hover:scale-[1.02] active:scale-95 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                Authenticate
                                <ArrowRight className="w-6 h-6" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-slate-400 font-bold text-sm">
                        New to the collective?{' '}
                        <Link to="/register" className="text-primary-600 font-black hover:underline inline-flex items-center gap-1 group">
                            Register now
                            <Zap className="w-3 h-3 fill-primary-600 group-hover:scale-125 transition-transform" />
                        </Link>
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 glass rounded-2xl flex items-center justify-center text-amber-500 shadow-lg rotate-12">
                    <Sparkles className="w-6 h-6" />
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
