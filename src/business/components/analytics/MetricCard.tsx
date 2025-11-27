import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface MetricCardProps {
    title: string;
    value: string | number;
    trend?: number;
    trendLabel?: string;
    icon: React.ReactNode;
    color?: 'blue' | 'green' | 'purple' | 'orange';
    delay?: number;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    trend,
    trendLabel = 'vs last period',
    icon,
    color = 'blue',
    delay = 0
}) => {
    const getColorClasses = () => {
        switch (color) {
            case 'green': return 'bg-green-50 text-green-600';
            case 'purple': return 'bg-purple-50 text-purple-600';
            case 'orange': return 'bg-orange-50 text-orange-600';
            default: return 'bg-blue-50 text-blue-600';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${getColorClasses()}`}>
                    {icon}
                </div>
                {trend !== undefined && (
                    <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                        {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        <span>{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-2xl font-semibold text-slate-900">{value}</h2>
                    {trendLabel && <span className="text-xs text-slate-400">{trendLabel}</span>}
                </div>
            </div>
        </motion.div>
    );
};
