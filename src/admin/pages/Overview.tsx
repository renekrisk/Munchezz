import React from 'react';
import {
    Users,
    ShoppingBag,
    TrendingUp,
    AlertCircle,
    Clock
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import { Card } from '../../shared/Card';

// Mock Data for Charts
const orderData = [
    { name: 'Mon', orders: 400, revenue: 2400 },
    { name: 'Tue', orders: 300, revenue: 1398 },
    { name: 'Wed', orders: 200, revenue: 9800 },
    { name: 'Thu', orders: 278, revenue: 3908 },
    { name: 'Fri', orders: 189, revenue: 4800 },
    { name: 'Sat', orders: 239, revenue: 3800 },
    { name: 'Sun', orders: 349, revenue: 4300 },
];

const revenueData = [
    { name: 'Restaurants', value: 4000 },
    { name: 'Groceries', value: 3000 },
    { name: 'Pharmacy', value: 2000 },
    { name: 'Retail', value: 2780 },
];

const KPICard: React.FC<{
    title: string;
    value: string;
    change: string;
    icon: React.ElementType;
    trend: 'up' | 'down' | 'neutral';
    color: string;
}> = ({ title, value, change, icon: Icon, trend, color }) => (
    <Card className="p-6 border-none shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-green-100 text-green-700' :
                trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                }`}>
                {change}
            </span>
        </div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
    </Card>
);

export const Overview: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                    <p className="text-slate-500 mt-1">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 outline-none">
                        <option>Today</option>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Year</option>
                    </select>
                    <button className="bg-primary hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Download Report
                    </button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Revenue"
                    value="KES 1,245,000"
                    change="+12.5%"
                    icon={TrendingUp}
                    trend="up"
                    color="bg-emerald-500 text-emerald-600"
                />
                <KPICard
                    title="Active Orders"
                    value="1,245"
                    change="+5.2%"
                    icon={ShoppingBag}
                    trend="up"
                    color="bg-blue-500 text-blue-600"
                />
                <KPICard
                    title="New Users"
                    value="342"
                    change="-2.1%"
                    icon={Users}
                    trend="down"
                    color="bg-purple-500 text-purple-600"
                />
                <KPICard
                    title="Pending Approvals"
                    value="12"
                    change="Requires Action"
                    icon={AlertCircle}
                    trend="neutral"
                    color="bg-amber-500 text-amber-600"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2">
                    <Card className="p-6 border-none shadow-sm h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Revenue & Orders Trend</h3>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={orderData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        itemStyle={{ color: '#1e293b', fontSize: '12px', fontWeight: 'bold' }}
                                    />
                                    <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                                    <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>

                {/* Secondary Chart */}
                <div className="lg:col-span-1">
                    <Card className="p-6 border-none shadow-sm h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Revenue by Category</h3>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={revenueData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} dy={10} />
                                    <Tooltip
                                        cursor={{ fill: '#f1f5f9' }}
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Recent Activity / Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6 border-none shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                                    <Clock className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-900 font-medium">New restaurant "Burger King" applied for verification.</p>
                                    <p className="text-xs text-slate-500 mt-1">2 minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6 border-none shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">System Alerts</h3>
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex items-start gap-4 p-3 bg-red-50 rounded-lg border border-red-100">
                                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-red-900 font-bold">High failure rate detected</p>
                                    <p className="text-xs text-red-700 mt-1">Payment gateway failure rate increased by 5% in the last hour.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
