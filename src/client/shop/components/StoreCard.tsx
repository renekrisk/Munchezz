import React from 'react';
import { Star, Clock, Bike } from 'lucide-react';
import type { Store } from '../lib/shopApi';
import { Link } from 'react-router-dom';

interface StoreCardProps {
    store: Store;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store }) => {
    return (
        <Link to={`/shop/store/${store.id}`} className="block group">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative h-40 overflow-hidden bg-slate-100">
                    <img
                        src={store.image}
                        alt={store.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold shadow-sm">
                        <Clock size={12} className="text-slate-600" />
                        <span>{store.deliveryTime}</span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-900 text-lg line-clamp-1 group-hover:text-yellow-500 transition-colors">
                            {store.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded text-green-700 text-xs font-bold">
                            <Star size={10} fill="currentColor" />
                            <span>{store.rating}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                        <span className="line-clamp-1">{store.tags.join(' • ')}</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium text-slate-600 pt-3 border-t border-slate-50">
                        <div className="flex items-center gap-1.5">
                            <Bike size={14} className="text-yellow-500" />
                            <span>{store.deliveryFee === 0 ? 'Free delivery' : `KES ${store.deliveryFee}`}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};
