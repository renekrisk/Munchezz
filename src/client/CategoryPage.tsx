import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getStoresByCategory, getCategoryById } from './data/mockData';
import type { CategoryId } from './data/mockData';
import { Card } from '../shared/Card';

export const CategoryPage: React.FC = () => {
    const { categoryId } = useParams<{ categoryId: string }>();
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState<'rating' | 'delivery' | 'fee'>('rating');

    const category = getCategoryById(categoryId as CategoryId);
    const stores = getStoresByCategory(categoryId as CategoryId);

    const sortedStores = [...stores].sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'delivery') return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        return a.deliveryFeeKes - b.deliveryFeeKes;
    });

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08
            }
        }
    };

    if (!category) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Category not found</h2>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-primary hover:underline"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mb-8"
                >
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center text-primary hover:text-primaryLight transition-colors mb-4"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </button>
                    <div className="flex items-center gap-4 mb-3">
                        <span className="text-5xl">{category.icon}</span>
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
                                {category.name}
                            </h1>
                            <p className="text-lg text-slate-600 mt-1">
                                {category.description}
                            </p>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500">
                        {stores.length} {stores.length === 1 ? 'store' : 'stores'} available
                    </p>
                </motion.div>

                {/* Filter Bar */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mb-6 flex flex-wrap items-center gap-3"
                >
                    <span className="text-sm font-medium text-slate-700">Sort by:</span>
                    {[
                        { value: 'rating', label: 'Best Rated' },
                        { value: 'delivery', label: 'Fastest Delivery' },
                        { value: 'fee', label: 'Low Delivery Fee' }
                    ].map((option) => (
                        <button
                            key={option.value}
                            onClick={() => setSortBy(option.value as typeof sortBy)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${sortBy === option.value
                                ? 'bg-primary text-white'
                                : 'bg-white text-slate-700 border border-slate-200 hover:border-primary'
                                }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </motion.div>

                {/* Store Grid */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {sortedStores.map((store) => (
                        <motion.div
                            key={store.id}
                            variants={fadeInUp}
                            whileHover={{ y: -4, scale: 1.01 }}
                            onClick={() => navigate(`/store/${store.id}`)}
                        >
                            <Card className="cursor-pointer hover:shadow-xl transition-all border-none h-full" noPadding>
                                <div className="h-48 w-full overflow-hidden relative rounded-t-2xl">
                                    <img
                                        className="w-full h-full object-cover"
                                        src={store.imageUrl}
                                        alt={store.name}
                                    />
                                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                                        <svg className="w-4 h-4 text-accent fill-current" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span className="text-sm font-semibold text-slate-900">{store.rating}</span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{store.name}</h3>
                                    <p className="text-sm text-slate-600 mb-3 line-clamp-2">{store.description}</p>
                                    <div className="flex items-center justify-between text-sm mb-3">
                                        <div className="flex items-center text-slate-500">
                                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {store.deliveryTime}
                                        </div>
                                        <div className="text-slate-500">
                                            Delivery: KES {store.deliveryFeeKes}
                                        </div>
                                    </div>
                                    <div className="text-sm text-primary font-semibold mb-3">
                                        Min order: KES {store.minOrderKes}
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {store.tags.slice(0, 3).map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Empty State */}
                {stores.length === 0 && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        className="text-center py-16"
                    >
                        <div className="text-6xl mb-4">{category.icon}</div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">No stores available</h3>
                        <p className="text-slate-600">Check back later for new stores in this category</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
