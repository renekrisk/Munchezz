import React from 'react';
import { Star, Clock, Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CardPremium } from '../../shared/variants/Card.premium';
import type { Store } from '../shop/lib/shopApi';

interface StoreCardPremiumProps {
    store: Store;
}

export const StoreCardPremium: React.FC<StoreCardPremiumProps> = ({ store }) => {
    return (
        <Link to={`/store/${store.id}`} className="block group">
            <CardPremium className="h-full flex flex-col transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl">
                {/* Image Area */}
                <div className="relative h-40 sm:h-48 overflow-hidden bg-munchezz-lightgray">
                    <img
                        src={store.image}
                        alt={store.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Badges */}
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex gap-2">
                        {store.isOpen !== undefined && (
                            <span className={`px-2.5 py-1 text-xs font-bold rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 ${store.isOpen
                                    ? 'bg-munchezz-green/90 text-white animate-pulse'
                                    : 'bg-munchezz-midgray/90 text-white'
                                }`}>
                                {store.isOpen ? '● Open' : 'Closed'}
                            </span>
                        )}
                        {store.deliveryFee === 0 && (
                            <span className="px-2.5 py-1 bg-munchezz-blue/90 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-lg">
                                Free Delivery
                            </span>
                        )}
                    </div>

                    {/* Favorite Button */}
                    <button className="absolute top-2 sm:top-3 right-2 sm:right-3 p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-munchezz-midgray hover:text-munchezz-red hover:bg-white transition-all duration-300 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95">
                        <Heart size={16} className="transition-transform duration-300" />
                    </button>
                </div>

                {/* Content Area */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col bg-gradient-to-b from-white to-munchezz-offwhite/30">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-base sm:text-lg text-munchezz-dark line-clamp-1 group-hover:text-munchezz-blue transition-colors duration-300">
                            {store.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-gradient-to-br from-yellow-50 to-orange-50 px-2 py-1 rounded-lg flex-shrink-0 shadow-sm">
                            <Star size={12} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-xs font-bold text-munchezz-dark">{store.rating}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
                        {store.tags.slice(0, 3).map((tag, i) => (
                            <span key={i} className="text-xs text-munchezz-midgray bg-munchezz-offwhite px-2 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-auto flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-munchezz-midgray border-t border-munchezz-lightgray/50 pt-3">
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} className="text-munchezz-blue" />
                            <span>{store.deliveryTime}</span>
                        </div>
                        {store.distance && (
                            <>
                                <div className="w-1 h-1 bg-munchezz-lightgray rounded-full" />
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={14} className="text-munchezz-green" />
                                    <span>{store.distance}</span>
                                </div>
                            </>
                        )}
                        <div className="w-1 h-1 bg-munchezz-lightgray rounded-full" />
                        <span className="font-semibold">
                            {store.deliveryFee === 0 ? 'Free' : `KES ${store.deliveryFee}`}
                        </span>
                    </div>
                </div>
            </CardPremium>
        </Link>
    );
};
