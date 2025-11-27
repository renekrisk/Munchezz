import React from 'react';
import { Download, Calendar } from 'lucide-react';
import {

    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area
} from 'recharts';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';

// Mock Data
const monthlyRevenue = [
    { name: 'Jan', revenue: 40000 },
    { name: 'Feb', revenue: 30000 },
    { name: 'Mar', revenue: 20000 },
    { name: 'Apr', revenue: 27800 },
    { name: 'May', revenue: 18900 },
    { name: 'Jun', revenue: 23900 },
    { name: 'Jul', revenue: 34900 },
    { name: 'Aug', revenue: 45000 },
    { name: 'Sep', revenue: 52000 },
    { name: 'Oct', revenue: 48000 },
    { name: 'Nov', revenue: 61000 },
    { name: 'Dec', revenue: 75000 },
];

const orderStatusData = [
    { name: 'Completed', value: 400 },
    { name: 'Cancelled', value: 30 },
    { name: 'Refunded', value: 15 },
    { name: 'Failed', value: 10 },
];

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#64748b'];

export const ReportsPage: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
                    <p className="text-slate-500 mt-1">Deep dive into your platform's performance.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
                        <Calendar className="w-4 h-4" />
                        Last 30 Days
                    </button>
                    <Button className="bg-primary hover:bg-blue-800 text-white">
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                    </Button>
                </div>
            </div>

            {/* Monthly Revenue Chart */}
            <Card className="p-6 border-none shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Monthly Revenue Growth</h3>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#2563eb" fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Order Status Distribution */}
                <Card className="p-6 border-none shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Order Status Distribution</h3>
                    <div className="h-[300px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={orderStatusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {orderStatusData.map((_entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-6 mt-4">
                        {orderStatusData.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                                <span className="text-sm text-slate-600">{entry.name}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Top Categories */}
                <Card className="p-6 border-none shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Popular Categories</h3>
                    <div className="space-y-6">
                        {[
                            { name: 'Fast Food', value: 85, color: 'bg-orange-500' },
                            { name: 'Groceries', value: 65, color: 'bg-green-500' },
                            { name: 'Pharmacy', value: 45, color: 'bg-blue-500' },
                            { name: 'Electronics', value: 30, color: 'bg-purple-500' },
                        ].map((category) => (
                            <div key={category.name}>
                                <div className="flex justify-between text-sm font-medium mb-2">
                                    <span className="text-slate-700">{category.name}</span>
                                    <span className="text-slate-900">{category.value}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2.5">
                                    <div className={`h-2.5 rounded-full ${category.color}`} style={{ width: `${category.value}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
