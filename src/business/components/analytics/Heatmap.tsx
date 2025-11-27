import React from 'react';
import { motion } from 'framer-motion';

interface HeatmapData {
    day: string;
    hours: number[]; // Array of 24 values representing order count per hour
}

interface HeatmapProps {
    data: HeatmapData[];
}

export const Heatmap: React.FC<HeatmapProps> = ({ data }) => {
    const getColor = (value: number) => {
        if (value === 0) return 'bg-slate-50';
        if (value < 5) return 'bg-green-100';
        if (value < 10) return 'bg-green-200';
        if (value < 20) return 'bg-green-300';
        if (value < 30) return 'bg-green-400';
        return 'bg-green-500';
    };

    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto"
        >
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Popular Order Hours</h3>
                <p className="text-sm text-slate-500">Heatmap of order volume over the last 7 days</p>
            </div>

            <div className="min-w-[600px]">
                <div className="flex mb-2">
                    <div className="w-16"></div>
                    {hours.map(h => (
                        <div key={h} className="flex-1 text-center text-xs text-slate-400">
                            {h % 3 === 0 ? `${h}:00` : ''}
                        </div>
                    ))}
                </div>

                <div className="space-y-1">
                    {data.map((dayData) => (
                        <div key={dayData.day} className="flex items-center gap-1">
                            <div className="w-16 text-xs font-medium text-slate-500">{dayData.day}</div>
                            {dayData.hours.map((count, hIndex) => (
                                <div
                                    key={hIndex}
                                    className={`flex-1 h-8 rounded-sm transition-all hover:ring-2 hover:ring-slate-300 relative group ${getColor(count)}`}
                                >
                                    {/* Custom Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                        {count} orders at {hIndex}:00
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="flex justify-end items-center gap-2 mt-4 text-xs text-slate-400">
                    <span>Less</span>
                    <div className="w-3 h-3 bg-slate-50 rounded-sm"></div>
                    <div className="w-3 h-3 bg-green-200 rounded-sm"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                    <span>More</span>
                </div>
            </div>
        </motion.div>
    );
};
