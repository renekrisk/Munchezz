import React from 'react';
import { motion } from 'framer-motion';
import type { Store } from '../data/mockData';

interface StoreCardProps {
    store: Store;
    onClick: () => void;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store, onClick }) => {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="group cursor-pointer bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            onClick={onClick}
        >
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={store.imageUrl}
                    alt={store.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {store.isFeatured && (
                        <span className="px-2 py-1 bg-accent text-slate-900 text-xs font-bold rounded-md shadow-sm">
                            FEATURED
                        </span>
                    )}
                    {store.minOrderKes < 500 && (
                        <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-md shadow-sm">
                            LOW MIN ORDER
                        </span>
                    )}
                </div>

                {/* Favorite Button */}
                <button
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white transition-colors group/fav"
                    onClick={(e) => {
                        e.stopPropagation();
                        // Handle favorite logic
                    }}
                >
                    <svg
                        className="w-5 h-5 text-white group-hover/fav:text-red-500 transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Delivery Time Badge */}
                <div className="absolute bottom-3 right-3 px-3 py-1 bg-white rounded-full shadow-sm flex items-center gap-1 text-xs font-bold text-slate-800">
                    <span className="text-slate-400">🕒</span>
                    {store.deliveryTime}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                        {store.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-lg">
                        <span className="text-xs">⭐</span>
                        <span className="text-xs font-bold text-slate-900">{store.rating}</span>
                    </div>
                </div>

                <p className="text-sm text-slate-500 line-clamp-1 mb-3">
                    {store.tags.join(' • ')}
                </p>

                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 border-t border-slate-50 pt-3">
                    <div className="flex items-center gap-1">
                        <span className="text-primary">🛵</span>
                        KES {store.deliveryFeeKes} delivery
                    </div>
                    {store.deliveryFeeKes === 0 && (
                        <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                            Free delivery
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};
