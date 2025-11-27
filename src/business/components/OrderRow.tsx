import React from 'react';
import { Clock, User } from 'lucide-react';
import type { Order } from '../../lib/mockApi';

interface OrderRowProps {
    order: Order;
    isSelected: boolean;
    onClick: () => void;
}

export const OrderRow: React.FC<OrderRowProps> = ({ order, isSelected, onClick }) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'bg-blue-50 text-blue-700';
            case 'Preparing': return 'bg-purple-50 text-purple-700';
            case 'Ready': return 'bg-yellow-50 text-yellow-700';
            case 'Out for Delivery': return 'bg-orange-50 text-orange-700';
            case 'Delivered': return 'bg-green-50 text-green-700';
            case 'Cancelled': return 'bg-red-50 text-red-700';
            default: return 'bg-slate-100 text-slate-600';
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div
            onClick={onClick}
            className={`p-4 border-b border-slate-100 cursor-pointer transition-all hover:bg-slate-50 ${isSelected ? 'bg-slate-50 border-l-4 border-l-slate-900' : 'border-l-4 border-l-transparent'
                }`}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-900">{order.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                    </span>
                </div>
                <span className="text-xs text-slate-400">{formatTime(order.createdAt)}</span>
            </div>

            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User size={14} />
                    <span className="truncate max-w-[120px]">{order.customer.name}</span>
                </div>
                <div className="text-sm font-medium text-slate-900">
                    KES {order.total.toLocaleString()}
                </div>
            </div>

            <div className="flex justify-between items-center mt-2 text-xs text-slate-500">
                <span>{order.items.length} items</span>
                {order.prepTime && (
                    <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{order.prepTime} min</span>
                    </div>
                )}
            </div>
        </div>
    );
};
