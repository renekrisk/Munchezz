import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ClientNavbar } from './ClientNavbar';
import { categories } from '../data/mockData';

export const ClientLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isAccountRoute = location.pathname.startsWith('/account');

    return (
        <div className="min-h-screen bg-slate-50">
            <ClientNavbar />

            <div className="flex">
                {/* Category Rail (Desktop Only, Not on Account Pages) */}
                {!isAccountRoute && (
                    <aside className="hidden lg:block w-64 border-r border-slate-200 bg-white min-h-[calc(100vh-4rem)] sticky top-16">
                        <div className="p-6">
                            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500 mb-4">
                                Categories
                            </h3>
                            <nav className="space-y-1">
                                {categories.map((category) => {
                                    const isActive = location.pathname === `/category/${category.id}`;

                                    return (
                                        <button
                                            key={category.id}
                                            type="button"
                                            onClick={() => navigate(`/category/${category.id}`)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${isActive
                                                ? 'bg-blue-50 text-primary font-medium'
                                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                                }`}
                                        >
                                            <span className="text-2xl">{category.icon}</span>
                                            <div className="flex-1">
                                                <div className="text-sm font-medium">{category.name}</div>
                                                <div className="text-xs text-slate-500 line-clamp-1">
                                                    {category.description}
                                                </div>
                                            </div>
                                            {isActive && (
                                                <motion.div
                                                    layoutId="category-indicator"
                                                    className="w-1 h-8 bg-primary rounded-full"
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
                )}

                {/* Main Content */}
                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
