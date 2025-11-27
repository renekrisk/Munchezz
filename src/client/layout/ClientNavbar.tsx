import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useCart } from '../cart/CartContext';
import { useUser } from '../user/UserContext';
import { Input } from '../../shared/Input';
import logoM from '../../assets/logo-m.png';

export const ClientNavbar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { totalItems, totalPriceKes, openCart } = useCart();
    const { profile } = useUser();
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const isAccountRoute = location.pathname.startsWith('/account');

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm'
                : 'bg-white border-b border-slate-100'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between gap-4">
                    {/* Logo */}
                    <button
                        type="button"
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 flex-shrink-0 focus:outline-none group"
                    >
                        <img
                            src={logoM}
                            alt="Munchezz"
                            className="h-8 w-auto sm:h-9 group-hover:scale-105 transition-transform"
                        />
                        <span className="text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase text-slate-900 hidden sm:block">
                            Munchezz
                        </span>
                    </button>

                    {/* Search Bar (Desktop) */}
                    {!isAccountRoute && (
                        <div className="hidden md:flex flex-1 max-w-xl mx-8">
                            <div className="relative w-full group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search stores or items..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 text-slate-900 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 sm:text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* Right Side */}
                    <div className="flex items-center gap-3">
                        {/* Cart Button */}
                        <button
                            type="button"
                            onClick={openCart}
                            className="relative flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors group"
                        >
                            <svg
                                className="w-6 h-6 text-slate-700 group-hover:text-primary transition-colors"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                />
                            </svg>
                            {totalItems > 0 && (
                                <>
                                    <span className="absolute -top-1 -right-1 bg-accent text-slate-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {totalItems}
                                    </span>
                                    <span className="hidden sm:inline text-sm font-medium text-slate-700">
                                        KES {totalPriceKes.toLocaleString()}
                                    </span>
                                </>
                            )}
                        </button>

                        {/* User Avatar */}
                        <button
                            type="button"
                            onClick={() => navigate('/account')}
                            className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            {profile.avatarUrl ? (
                                <img
                                    src={profile.avatarUrl}
                                    alt={profile.fullName}
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold">
                                    {getInitials(profile.fullName)}
                                </div>
                            )}
                            <span className="hidden lg:inline text-sm font-medium text-slate-700">
                                {profile.fullName.split(' ')[0]}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Search */}
                {!isAccountRoute && (
                    <div className="md:hidden pb-3">
                        <Input
                            name="mobile-search"
                            label=""
                            type="text"
                            placeholder="Search stores or items..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full"
                        />
                    </div>
                )}
            </nav>
        </header>
    );
};
