import React from 'react';
import { Button } from '../../shared/Button';
import type { Order } from '../../lib/mockApi';

interface OrderActionsProps {
    order: Order;
    onAction: (action: string) => void;
    isProcessing: boolean;
}

export const OrderActions: React.FC<OrderActionsProps> = ({ order, onAction, isProcessing }) => {
    if (order.status === 'New') {
        return (
            <div className="flex gap-3">
                <Button
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => onAction('accept')}
                    isLoading={isProcessing}
                >
                    Accept Order
                </Button>
                <Button
                    variant="outline"
                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                    onClick={() => onAction('reject')}
                    disabled={isProcessing}
                >
                    Reject
                </Button>
            </div>
        );
    }

    if (order.status === 'Preparing') {
        return (
            <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => onAction('ready')}
                isLoading={isProcessing}
            >
                Mark as Ready
            </Button>
        );
    }

    if (order.status === 'Ready') {
        return (
            <Button
                className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                onClick={() => onAction('assign_rider')}
                isLoading={isProcessing}
            >
                Assign Rider
            </Button>
        );
    }

    if (order.status === 'Out for Delivery') {
        return (
            <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={() => onAction('delivered')}
                isLoading={isProcessing}
            >
                Mark Delivered
            </Button>
        );
    }

    return null;
};
