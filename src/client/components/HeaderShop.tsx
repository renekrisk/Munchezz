import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../shop/hooks/useCart';
import logoM from '../../assets/logo-m.png';

interface HeaderShopProps {
    onSearch?: (query: string) => void;
}

export const HeaderShop: React.FC<HeaderShopProps> = ({ onSearch }) => {
    const { items, toggleCart } = useCart();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        if (onSearch) {
            onSearch(value);
        }
    };

    return (
        <header className="sticky top-0 z-40 bg-white border-b border-munchezz-lightgray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

                {/* Logo & Location */}
                <div className="flex items-center gap-4 sm:gap-6">
                    <Link to="/dashboard" className="flex items-center gap-2 group">
                        <img
                            src={logoM}
                            alt="Munchezz"
                            className="h-8 w-auto sm:h-9 group-hover:scale-105 transition-transform"
                        />
                        <span className="font-bold text-xl tracking-tight text-munchezz-dark hidden sm:block">Munchezz</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-2 bg-munchezz-offwhite px-3 py-1.5 rounded-full border border-munchezz-lightgray hover:border-munchezz-blue/30 transition-colors cursor-pointer">
                        <MapPin size={16} className="text-munchezz-blue" />
                        <span className="text-sm font-medium text-munchezz-dark truncate max-w-[150px]">
                            Nairobi, Westlands
                        </span>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="flex-1 max-w-xl hidden md:block">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-munchezz-midgray group-focus-within:text-munchezz-blue transition-colors" size={18} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleSearchChange}
                            placeholder="Search for food, groceries, meds..."
                            className="w-full pl-10 pr-4 py-2 bg-munchezz-offwhite border border-munchezz-lightgray rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-blue/20 focus:border-munchezz-blue transition-all"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <Link to="/account" className="p-2 hover:bg-munchezz-offwhite rounded-full transition-colors text-munchezz-dark">
                        <User size={20} />
                    </Link>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-munchezz-offwhite rounded-full transition-colors text-munchezz-dark relative group"
                    >
                        <ShoppingBag size={20} className="group-hover:text-munchezz-blue transition-colors" />
                        {items.length > 0 && (
                            <span className="absolute top-1 right-1 w-4 h-4 bg-munchezz-red text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                                {items.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};
