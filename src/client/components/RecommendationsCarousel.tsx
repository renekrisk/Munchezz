import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ChevronRight, Star } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    image: string;
    price: number;
    rating: number;
    reviews: number;
    storeName: string;
}

interface RecommendationsCarouselProps {
    title: string;
    subtitle?: string;
    products: Product[];
    icon?: React.ReactNode;
}

export const RecommendationsCarousel: React.FC<RecommendationsCarouselProps> = ({
    title,
    subtitle,
    products,
    icon = <Sparkles className="w-5 h-5" />,
}) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <section className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl text-white">
                        {icon}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
                        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
                    </div>
                </div>
                <button className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
                    View All
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            {/* Carousel */}
            <div className="relative">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className="flex-shrink-0 w-64 snap-start"
                        >
                            <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group">
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-700">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Favorite Button */}
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-slate-800 transition-colors shadow-lg">
                                        <Heart className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                                    </button>
                                    {/* Quick Add Badge */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: hoveredId === product.id ? 1 : 0, y: hoveredId === product.id ? 0 : 10 }}
                                        className="absolute bottom-3 right-3"
                                    >
                                        <button className="px-4 py-2 bg-primary-500 text-white rounded-full text-sm font-medium shadow-lg hover:bg-primary-600 transition-colors">
                                            Quick Add
                                        </button>
                                    </motion.div>
                                </div>

                                {/* Content */}
                                <div className="p-4 space-y-2">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 flex-1">
                                            {product.name}
                                        </h3>
                                    </div>

                                    <p className="text-sm text-slate-500 dark:text-slate-400">{product.storeName}</p>

                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                                {product.rating}
                                            </span>
                                        </div>
                                        <span className="text-sm text-slate-400">({product.reviews})</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
                                            KES {product.price.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Quick Actions Component
interface QuickAction {
    id: string;
    label: string;
    icon: React.ReactNode;
    color: string;
    onClick: () => void;
}

export const QuickActions: React.FC<{ actions: QuickAction[] }> = ({ actions }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {actions.map((action) => (
                <button
                    key={action.id}
                    onClick={action.onClick}
                    className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-2xl hover:shadow-lg transition-all duration-200 group border border-slate-100 dark:border-slate-700"
                >
                    <div className={`p-3 ${action.color} rounded-xl group-hover:scale-110 transition-transform`}>
                        {action.icon}
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{action.label}</span>
                </button>
            ))}
        </div>
    );
};
