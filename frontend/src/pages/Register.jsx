import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Smartphone, Lock, User as UserIcon, Mail, AlertCircle, CheckCircle2, ArrowRight, UserPlus, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(formData);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-[95vh] flex items-center justify-center p-6 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 -z-10 w-[600px] h-[600px] bg-primary-200/20 blur-[130px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-200/20 blur-[110px] rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl w-full glass p-10 md:p-14 rounded-[3.5rem] shadow-2xl relative"
            >
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ rotate: -10, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 text-white rounded-[2.2rem] mb-8 shadow-2xl shadow-primary-200"
                    >
                        <UserPlus className="w-10 h-10" />
                    </motion.div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Join the Collective</h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Secure your place in the future of mobile commerce</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-5 bg-red-50 border border-red-100 rounded-3xl flex items-center gap-4 text-red-600"
                    >
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span className="text-xs font-black uppercase tracking-tight">{error}</span>
                    </motion.div>
                )}

                {success && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center gap-4 text-emerald-600"
                    >
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        <span className="text-sm font-black uppercase tracking-tight">Identity verified. Initiating teleport to login...</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Identity</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-6 flex items-center text-slate-400 group-focus-within:text-primary-600 transition-colors">
                                <UserIcon className="w-4 h-4" />
                            </span>
                            <input
                                type="text"
                                required
                                className="block w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-bold placeholder:text-slate-300"
                                placeholder="Username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Communication</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-6 flex items-center text-slate-400 group-focus-within:text-primary-600 transition-colors">
                                <Mail className="w-4 h-4" />
                            </span>
                            <input
                                type="email"
                                required
                                className="block w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-bold placeholder:text-slate-300"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Credential</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-6 flex items-center text-slate-400 group-focus-within:text-primary-600 transition-colors">
                                <Lock className="w-4 h-4" />
                            </span>
                            <input
                                type="password"
                                required
                                minLength={6}
                                className="block w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-bold placeholder:text-slate-300"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Security Role</label>
                        <div className="relative group">
                            <select
                                className="block w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-primary-100 focus:border-primary-400 focus:bg-white transition-all outline-none font-black appearance-none cursor-pointer"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option value="user">Privileged Customer</option>
                                <option value="admin">System Administrator</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-slate-400 group-focus-within:text-primary-600">
                                <ChevronDownIcon />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || success}
                        className="md:col-span-2 w-full h-16 bg-slate-900 text-white rounded-[1.8rem] font-black text-lg hover:bg-primary-600 hover:scale-[1.02] active:scale-95 shadow-2xl shadow-slate-200 transition-all flex items-center justify-center gap-4 disabled:opacity-50 mt-4"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                Establish Identity
                                <ArrowRight className="w-6 h-6" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-slate-400 font-bold text-sm">
                        Already part of the collective?{' '}
                        <Link to="/login" className="text-primary-600 font-black hover:underline inline-flex items-center gap-1 group">
                            Sign in now
                            <Zap className="w-3 h-3 fill-primary-600 group-hover:scale-125 transition-transform" />
                        </Link>
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -left-6 w-16 h-16 glass rounded-3xl flex items-center justify-center text-primary-500 shadow-xl -rotate-12 animate-bounce-slow">
                    <Sparkles className="w-8 h-8" />
                </div>
            </motion.div>
        </div>
    );
};

const ChevronDownIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
    </svg>
);

export default Register;
