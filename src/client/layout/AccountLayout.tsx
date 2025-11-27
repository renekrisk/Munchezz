import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const AccountLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const menuItems = [
        { path: '/account', label: 'Overview', icon: '📊' },
        { path: '/account/profile', label: 'Profile', icon: '👤' },
        { path: '/account/orders', label: 'Orders', icon: '📦' },
        { path: '/account/addresses', label: 'Addresses', icon: '📍' },
        { path: '/account/payments', label: 'Payments', icon: '💳' },
        { path: '/account/settings', label: 'Settings', icon: '⚙️' }
    ];

    const isActive = (path: string) => {
        if (path === '/account') {
            return location.pathname === '/account';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            type="button"
                            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <span className="text-sm font-medium">Menu</span>
                        </button>
                    </div>

                    {/* Sidebar */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
                            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500 mb-4">
                                Account
                            </h2>
                            <nav className="space-y-1">
                                {menuItems.map((item) => {
                                    const active = isActive(item.path);

                                    return (
                                        <button
                                            key={item.path}
                                            type="button"
                                            onClick={() => navigate(item.path)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${active
                                                    ? 'bg-blue-50 text-primary font-medium'
                                                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                                }`}
                                        >
                                            <span className="text-xl">{item.icon}</span>
                                            <span className="text-sm">{item.label}</span>
                                            {active && (
                                                <motion.div
                                                    layoutId="account-indicator"
                                                    className="ml-auto w-1.5 h-1.5 bg-primary rounded-full"
                                                    initial={false}
                                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Mobile Sidebar */}
                    <AnimatePresence>
                        {isMobileSidebarOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsMobileSidebarOpen(false)}
                                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                                />
                                <motion.div
                                    initial={{ x: '-100%' }}
                                    animate={{ x: 0 }}
                                    exit={{ x: '-100%' }}
                                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                    className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-2xl z-50 lg:hidden"
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
                                                Account
                                            </h2>
                                            <button
                                                type="button"
                                                onClick={() => setIsMobileSidebarOpen(false)}
                                                className="text-slate-500 hover:text-slate-700"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                        <nav className="space-y-1">
                                            {menuItems.map((item) => {
                                                const active = isActive(item.path);

                                                return (
                                                    <button
                                                        key={item.path}
                                                        type="button"
                                                        onClick={() => {
                                                            navigate(item.path);
                                                            setIsMobileSidebarOpen(false);
                                                        }}
                                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${active
                                                                ? 'bg-blue-50 text-primary font-medium'
                                                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                                            }`}
                                                    >
                                                        <span className="text-xl">{item.icon}</span>
                                                        <span className="text-sm">{item.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </nav>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>

                    {/* Main Content */}
                    <div className="flex-1">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
};
