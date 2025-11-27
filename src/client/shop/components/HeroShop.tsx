import React, { useState, useEffect } from 'react';
import type { HeroBanner } from '../lib/shopApi';
import { Button } from '../../../shared/Button';

interface HeroShopProps {
    banners: HeroBanner[];
}

export const HeroShop: React.FC<HeroShopProps> = ({ banners }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [banners.length]);

    if (banners.length === 0) return null;

    return (
        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-8 group">
            <div
                className="absolute inset-0 flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {banners.map((banner) => (
                    <div
                        key={banner.id}
                        className="w-full h-full flex-shrink-0 relative"
                        style={{ backgroundColor: banner.bgColor }}
                    >
                        <div className="absolute inset-0 flex items-center justify-between px-8 sm:px-16">
                            <div className="w-1/2 z-10 space-y-4">
                                <h2
                                    className="text-3xl sm:text-5xl font-bold leading-tight"
                                    style={{ color: banner.textColor }}
                                >
                                    {banner.title}
                                </h2>
                                <Button
                                    className="rounded-full px-8 font-bold transition-transform hover:scale-105"
                                    style={{
                                        backgroundColor: banner.btnColor,
                                        color: '#fff',
                                        border: 'none'
                                    }}
                                >
                                    {banner.btnText}
                                </Button>
                            </div>

                            <div className="w-1/2 h-full relative flex items-center justify-center">
                                <img
                                    src={banner.image}
                                    alt={banner.title}
                                    className="max-h-[80%] max-w-full object-contain drop-shadow-2xl transform transition-transform duration-700 hover:scale-110"
                                />
                            </div>
                        </div>

                        {/* Decorative circles */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-black/5 blur-3xl" />
                    </div>
                ))}
            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {banners.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`
              w-2 h-2 rounded-full transition-all duration-300 
              ${idx === currentIndex ? 'w-6 bg-slate-900' : 'bg-slate-900/20 hover:bg-slate-900/40'}
            `}
                    />
                ))}
            </div>
        </div>
    );
};
