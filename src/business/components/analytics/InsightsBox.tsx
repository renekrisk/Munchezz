import React from 'react';
import { Lightbulb, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface Insight {
    type: 'positive' | 'neutral' | 'warning';
    icon: 'trend' | 'time' | 'alert';
    text: string;
}

export const InsightsBox: React.FC = () => {
    const insights: Insight[] = [
        { type: 'positive', icon: 'trend', text: 'Your sales increased 12% this week compared to last week.' },
        { type: 'neutral', icon: 'time', text: 'Most orders are placed between 5 PM and 8 PM on Fridays.' },
        { type: 'positive', icon: 'trend', text: 'Chicken Burger is trending upward with a 15% increase in orders.' },
        { type: 'warning', icon: 'alert', text: 'Refund rate is slightly higher (2%) on weekends.' },
    ];

    const getIcon = (icon: string) => {
        switch (icon) {
            case 'trend': return <TrendingUp size={18} />;
            case 'time': return <Clock size={18} />;
            case 'alert': return <AlertCircle size={18} />;
            default: return <Lightbulb size={18} />;
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case 'positive': return 'bg-green-50 text-green-700 border-green-100';
            case 'warning': return 'bg-orange-50 text-orange-700 border-orange-100';
            default: return 'bg-blue-50 text-blue-700 border-blue-100';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full"
        >
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
                    <Lightbulb size={20} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Performance Insights</h3>
            </div>

            <div className="space-y-4">
                {insights.map((insight, index) => (
                    <div
                        key={index}
                        className={`p-4 rounded-xl border flex gap-3 items-start ${getColor(insight.type)}`}
                    >
                        <div className="mt-0.5 flex-shrink-0">
                            {getIcon(insight.icon)}
                        </div>
                        <p className="text-sm font-medium leading-relaxed">
                            {insight.text}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <button className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors">
                    View All Insights
                </button>
            </div>
        </motion.div>
    );
};
