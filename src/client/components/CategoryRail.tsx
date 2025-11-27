import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/mockData';

export const CategoryRail: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 pt-2">
            <div className="flex gap-4 min-w-max">
                {categories.map((category, idx) => (
                    <motion.button
                        key={category.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/category/${category.id}`)}
                        className="flex flex-col items-center gap-3 min-w-[100px] p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group"
                    >
                        <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-2xl group-hover:bg-primary/10 transition-colors">
                            {category.icon}
                        </div>
                        <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors">
                            {category.name}
                        </span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};
