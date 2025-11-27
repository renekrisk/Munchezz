import React from 'react';
import { DollarSign, ShoppingBag, Users, TrendingUp, Calendar, Download } from 'lucide-react';
import { Button } from '../../shared/Button';
import { MetricCard } from '../components/analytics/MetricCard';
import { SalesChart } from '../components/analytics/SalesChart';
import { StatusChart } from '../components/analytics/StatusChart';
import { TopItemsChart } from '../components/analytics/TopItemsChart';
import { RevenueChart } from '../components/analytics/RevenueChart';
import { Heatmap } from '../components/analytics/Heatmap';
import { InsightsBox } from '../components/analytics/InsightsBox';

export const Analytics: React.FC = () => {
    // Mock Data
    const salesData = Array.from({ length: 30 }, (_, i) => ({
        date: `Nov ${i + 1}`,
        sales: Math.floor(Math.random() * 50000) + 20000,
    }));

    const statusData = [
        { status: 'Delivered', count: 145, color: '#10B981' },
        { status: 'New', count: 24, color: '#3B82F6' },
        { status: 'Preparing', count: 18, color: '#8B5CF6' },
        { status: 'Ready', count: 12, color: '#F59E0B' },
        { status: 'Cancelled', count: 8, color: '#EF4444' },
    ];

    const topItemsData = [
        { name: 'Chicken Burger', sales: 450 },
        { name: 'Spicy Fries', sales: 380 },
        { name: 'Coke Zero', sales: 320 },
        { name: 'Cheese Pizza', sales: 290 },
        { name: 'Veggie Wrap', sales: 250 },
        { name: 'Iced Coffee', sales: 210 },
        { name: 'Donut Box', sales: 180 },
        { name: 'Caesar Salad', sales: 150 },
        { name: 'Milkshake', sales: 120 },
        { name: 'Water', sales: 100 },
    ];

    const revenueData = [
        { name: 'Fast Food', value: 450000, color: '#10B981' },
        { name: 'Drinks', value: 120000, color: '#3B82F6' },
        { name: 'Desserts', value: 80000, color: '#F59E0B' },
        { name: 'Healthy', value: 50000, color: '#8B5CF6' },
    ];

    const heatmapData = [
        { day: 'Mon', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 30)) },
        { day: 'Tue', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 30)) },
        { day: 'Wed', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 30)) },
        { day: 'Thu', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 35)) },
        { day: 'Fri', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 50)) },
        { day: 'Sat', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 60)) },
        { day: 'Sun', hours: Array.from({ length: 24 }, () => Math.floor(Math.random() * 45)) },
    ];

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-light text-slate-900">Analytics</h1>
                    <p className="text-slate-500 text-sm mt-1">Deep dive into your business performance.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Calendar size={16} />
                        Last 30 Days
                    </Button>
                    <Button className="bg-slate-900 text-white hover:bg-slate-800 gap-2">
                        <Download size={16} />
                        Export Report
                    </Button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="Total Revenue"
                    value="KES 1.2M"
                    trend={12.5}
                    icon={<DollarSign size={20} />}
                    color="green"
                    delay={0}
                />
                <MetricCard
                    title="Total Orders"
                    value="1,452"
                    trend={8.2}
                    icon={<ShoppingBag size={20} />}
                    color="blue"
                    delay={0.1}
                />
                <MetricCard
                    title="Active Customers"
                    value="892"
                    trend={-2.4}
                    icon={<Users size={20} />}
                    color="purple"
                    delay={0.2}
                />
                <MetricCard
                    title="Avg. Order Value"
                    value="KES 850"
                    trend={5.1}
                    icon={<TrendingUp size={20} />}
                    color="orange"
                    delay={0.3}
                />
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <SalesChart data={salesData} />
                </div>
                <div>
                    <StatusChart data={statusData} />
                </div>
            </div>

            {/* Secondary Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                    <TopItemsChart data={topItemsData} />
                </div>
                <div>
                    <RevenueChart data={revenueData} totalRevenue="KES 700k" />
                </div>
                <div>
                    <InsightsBox />
                </div>
            </div>

            {/* Heatmap Section */}
            <div>
                <Heatmap data={heatmapData} />
            </div>
        </div>
    );
};
