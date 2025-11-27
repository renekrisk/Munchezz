import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    ShoppingBag,
    Users,
    AlertCircle,
    Clock
} from 'lucide-react';
import { Button } from '../../shared/Button';
import { PageWrapper } from '../components/PageWrapper';
import { CardWrapper } from '../components/CardWrapper';

export const Dashboard: React.FC = () => {
    const kpiData = [
        { label: "Today's Orders", value: '48', change: '+12%', trend: 'up', icon: ShoppingBag, color: 'bg-blue-50 text-blue-600' },
        { label: 'Revenue Today', value: 'KES 42,500', change: '+8%', trend: 'up', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
        { label: 'Active Orders', value: '6', change: 'Live', trend: 'up', icon: Clock, color: 'bg-orange-50 text-orange-600' },
        { label: 'Avg Order Value', value: 'KES 885', change: '+2%', trend: 'up', icon: Users, color: 'bg-purple-50 text-purple-600' },
    ];

    const recentOrders = [
        { id: '#ORD-7782', customer: 'Sarah M.', items: '2x Chicken Burger, 1x Fries', total: 'KES 1,450', status: 'New', statusColor: 'bg-blue-50 text-blue-700' },
        { id: '#ORD-7781', customer: 'James K.', items: '1x Family Pizza Deal', total: 'KES 2,200', status: 'Preparing', statusColor: 'bg-orange-50 text-orange-700' },
        { id: '#ORD-7780', customer: 'David L.', items: '3x Milkshake', total: 'KES 900', status: 'Ready', statusColor: 'bg-purple-50 text-purple-700' },
        { id: '#ORD-7779', customer: 'Emily R.', items: '1x Caesar Salad', total: 'KES 850', status: 'Delivered', statusColor: 'bg-green-50 text-green-700' },
        { id: '#ORD-7778', customer: 'Michael B.', items: '2x Beef Burger', total: 'KES 1,600', status: 'Delivered', statusColor: 'bg-green-50 text-green-700' },
    ];

    return (
        <PageWrapper
            title="Dashboard Overview"
            subtitle="Welcome back, here's what's happening today."
            action={
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">View Reports</Button>
                    <Button size="sm" className="bg-slate-900 text-white hover:bg-slate-800 w-full sm:w-auto">Create Product</Button>
                </div>
            }
        >
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {kpiData.map((kpi, index) => (
                    <CardWrapper key={index} hover>
                        <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                                <p className="text-xs sm:text-sm text-slate-500 truncate">{kpi.label}</p>
                                <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
                                <div className={`flex items-center gap-1 mt-2 text-xs sm:text-sm ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                    {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                    <span>{kpi.change}</span>
                                </div>
                            </div>
                            <div className={`p-2 sm:p-3 rounded-lg ${kpi.color}`}>
                                <kpi.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                        </div>
                    </CardWrapper>
                ))}
            </div>

            {/* Recent Orders & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                {/* Recent Orders - Card-based layout */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <h2 className="text-base sm:text-lg font-semibold text-slate-900">Recent Orders</h2>
                        <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
                    </div>

                    <div className="space-y-3">
                        {recentOrders.map((order) => (
                            <CardWrapper key={order.id} padding="sm" hover>
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-semibold text-slate-900 text-sm">{order.id}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${order.statusColor}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-600">{order.customer}</p>
                                        <p className="text-xs text-slate-500 mt-0.5 hidden sm:block truncate">{order.items}</p>
                                    </div>
                                    <div className="text-right ml-4 flex-shrink-0">
                                        <p className="font-bold text-slate-900 text-sm sm:text-base">{order.total}</p>
                                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium mt-1">
                                            View
                                        </button>
                                    </div>
                                </div>
                            </CardWrapper>
                        ))}
                    </div>
                </div>

                {/* Alerts & Quick Stats */}
                <div className="space-y-4 md:space-y-6">
                    <h2 className="text-base sm:text-lg font-semibold text-slate-900">Alerts & Actions</h2>

                    {/* Stock Alerts */}
                    <CardWrapper>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                                <AlertCircle size={18} />
                            </div>
                            <h3 className="font-medium text-slate-900 text-sm sm:text-base">Low Stock Alerts</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-xs sm:text-sm">
                                <span className="text-slate-600">Coca Cola 500ml</span>
                                <span className="text-red-600 font-medium">3 left</span>
                            </div>
                            <div className="flex justify-between items-center text-xs sm:text-sm">
                                <span className="text-slate-600">Chicken Wings</span>
                                <span className="text-red-600 font-medium">5 portions</span>
                            </div>
                            <Button variant="outline" size="sm" className="w-full mt-2 text-xs h-8">Restock Now</Button>
                        </div>
                    </CardWrapper>

                    {/* Top Products */}
                    <CardWrapper>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                <TrendingUp size={18} />
                            </div>
                            <h3 className="font-medium text-slate-900 text-sm sm:text-base">Top Selling</h3>
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: 'Chicken Burger', sales: 142, percent: 75 },
                                { name: 'Large Fries', sales: 98, percent: 50 },
                                { name: 'Vanilla Shake', sales: 65, percent: 35 },
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs sm:text-sm mb-1">
                                        <span className="text-slate-600">{item.name}</span>
                                        <span className="font-medium text-slate-900">{item.sales}</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-900 rounded-full transition-all duration-300"
                                            style={{ width: `${item.percent}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardWrapper>
                </div>
            </div>
        </PageWrapper>
    );
};
