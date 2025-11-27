import React from 'react';
import { motion } from 'framer-motion';

interface FilterBarProps {
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

const filters = [
    { id: 'all', label: 'All' },
    { id: 'rating', label: 'Top Rated', icon: '⭐' },
    { id: 'fast_delivery', label: 'Under 30 min', icon: '⚡' },
    { id: 'offers', label: 'Offers', icon: '🏷️' },
    { id: 'popular', label: 'Popular', icon: '🔥' },
];

export const FilterBar: React.FC<FilterBarProps> = ({ activeFilter, onFilterChange }) => {
    return (
        <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {filters.map((filter) => (
                <motion.button
                    key={filter.id}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onFilterChange(filter.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${activeFilter === filter.id
                            ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                >
                    {filter.icon && <span>{filter.icon}</span>}
                    {filter.label}
                </motion.button>
            ))}
        </div>
    );
};
