import React from 'react';
import type { HeroBanner } from '../shop/lib/shopApi';

interface HeroCleanProps {
    banner?: HeroBanner;
}

export const HeroClean: React.FC<HeroCleanProps> = ({ banner }) => {
    if (!banner) return null;

    return (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-munchezz-blue to-blue-600 h-[300px] md:h-[400px] shadow-2xl shadow-blue-200/50 group">
            <div className="absolute inset-0">
                <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Wave separator at bottom */}
            <svg className="absolute bottom-0 left-0 w-full h-16 text-white" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,0 C150,80 350,80 600,60 C850,40 1050,40 1200,60 L1200,120 L0,120 Z" fill="currentColor" opacity="0.1" />
            </svg>

            <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-2xl">
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight animate-fade-in">
                    {banner.title}
                </h1>
                {banner.subtitle && (
                    <p className="text-base md:text-lg text-white/95 mb-8 font-medium animate-fade-in animation-delay-100">
                        {banner.subtitle}
                    </p>
                )}

                <button
                    className="w-fit px-8 py-3.5 bg-white text-munchezz-dark font-bold rounded-2xl hover:bg-munchezz-offwhite transition-all duration-300 shadow-2xl hover:shadow-xl hover:scale-105 active:scale-95 animate-fade-in animation-delay-200"
                >
                    {banner.btnText}
                </button>
            </div>
        </div>
    );
};
