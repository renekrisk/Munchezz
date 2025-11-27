import React from 'react';
import { Search, Filter, Eye, AlertTriangle } from 'lucide-react';
import { Card } from '../../shared/Card';

// Mock Data
const orders = [
    { id: 'ORD-001', client: 'John Doe', business: 'Burger King', total: 'KES 1,200', status: 'Pending', rider: 'Unassigned', date: '2024-02-20 10:30 AM' },
    { id: 'ORD-002', client: 'Alice Green', business: 'City Pharmacy', total: 'KES 450', status: 'Delivering', rider: 'Mike Ross', date: '2024-02-20 10:15 AM' },
    { id: 'ORD-003', client: 'Bob Smith', business: 'Healthy Greens', total: 'KES 3,500', status: 'Completed', rider: 'Sarah Wilson', date: '2024-02-20 09:45 AM' },
    { id: 'ORD-004', client: 'David Lee', business: 'Pizza Hut', total: 'KES 1,800', status: 'Cancelled', rider: '-', date: '2024-02-19 08:20 PM' },
    { id: 'ORD-005', client: 'Emma Watson', business: 'Tech Gadgets', total: 'KES 15,000', status: 'Accepted', rider: 'James Bond', date: '2024-02-20 10:40 AM' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const styles = {
        Pending: 'bg-amber-100 text-amber-800',
        Accepted: 'bg-blue-100 text-blue-800',
        Delivering: 'bg-purple-100 text-purple-800',
        Completed: 'bg-green-100 text-green-800',
        Cancelled: 'bg-red-100 text-red-800',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status as keyof typeof styles] || 'bg-slate-100 text-slate-800'}`}>
            {status}
        </span>
    );
};

export const OrdersPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Orders Management</h1>
                    <p className="text-slate-500 mt-1">Track and manage all orders in real-time.</p>
                </div>
            </div>

            <Card className="border-none shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4 bg-white">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by Order ID, Client or Business..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
                        <Filter className="w-4 h-4" />
                        Status: All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Client</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Business</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rider</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                                        {order.id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {order.client}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {order.business}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                                        {order.total}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <StatusBadge status={order.status} />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {order.rider}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-primary rounded-full hover:bg-primary/5 transition-colors" title="View Details">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-amber-600 rounded-full hover:bg-amber-50 transition-colors" title="Flag Issue">
                                                <AlertTriangle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
