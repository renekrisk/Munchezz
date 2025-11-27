import React from 'react';
import type { Category } from '../lib/shopApi';

interface CategoryStripProps {
    categories: Category[];
    selectedId?: string;
    onSelect?: (id: string) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({ categories, selectedId, onSelect }) => {
    return (
        <div className="flex gap-4 overflow-x-auto pb-4 px-4 sm:px-0 no-scrollbar">
            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onSelect?.(category.id)}
                    className={`
            flex flex-col items-center min-w-[80px] group transition-transform hover:scale-105 active:scale-95
          `}
                >
                    <div
                        className={`
              w-16 h-16 rounded-full flex items-center justify-center mb-2 shadow-sm border
              ${selectedId === category.id ? 'border-yellow-400 ring-2 ring-yellow-400 ring-offset-2' : 'border-slate-100'}
            `}
                        style={{ backgroundColor: category.bgColor || '#f8f9fa' }}
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                            className="w-8 h-8 object-contain"
                            loading="lazy"
                        />
                    </div>
                    <span className={`text-xs font-medium ${selectedId === category.id ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                        {category.name}
                    </span>
                </button>
            ))}
        </div>
    );
};
