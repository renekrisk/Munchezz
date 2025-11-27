import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface RevenueData {
    name: string;
    value: number;
    color: string;
    [key: string]: string | number;
}

interface RevenueChartProps {
    data: RevenueData[];
    totalRevenue: string;
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data, totalRevenue }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-[400px]"
        >
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Revenue by Category</h3>
                <p className="text-sm text-slate-500">Sales distribution across categories</p>
            </div>

            <div className="h-[300px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={110}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                borderRadius: '8px',
                                border: '1px solid #E2E8F0',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                            }}
                            formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Revenue']}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            formatter={(value) => <span className="text-slate-600 text-sm ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Total</p>
                    <p className="text-xl font-bold text-slate-900">{totalRevenue}</p>
                </div>
            </div>
        </motion.div>
    );
};
