import React, { useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';

interface TopBarProps {
    onMenuClick?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onMenuClick }) => {
    const [isStoreOpen, setIsStoreOpen] = useState(true);

    return (
        <header className="h-16 bg-white border-b border-slate-200 fixed top-0 right-0 left-0 lg:left-64 z-20 px-4 lg:px-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
                {/* Mobile menu button */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
                    aria-label="Open menu"
                >
                    <Menu size={20} />
                </button>

                {/* Store info */}
                <div className="hidden md:flex items-center gap-2 text-sm">
                    <span className="font-medium text-slate-900">Burger King - Westlands</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-green-600 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Online
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
                {/* Search bar */}
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        type="text"
                        placeholder="Search orders, products..."
                        className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    />
                </div>

                {/* Store status toggle */}
                <button
                    onClick={() => setIsStoreOpen(!isStoreOpen)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${isStoreOpen
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                >
                    {isStoreOpen ? 'Store Open' : 'Store Closed'}
                </button>

                {/* Notifications */}
                <button className="relative p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                {/* Profile */}
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                    <img
                        src="https://ui-avatars.com/api/?name=Store+Manager&background=0f172a&color=fff"
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </header>
    );
};
