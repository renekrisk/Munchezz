import React from 'react';
import { User, Phone, MapPin, CreditCard, Bike } from 'lucide-react';
import type { Order } from '../../lib/mockApi';
import { OrderActions } from '../components/OrderActions';
import { Card } from '../../shared/Card';

interface OrderDetailsProps {
    order: Order;
    onAction: (action: string) => void;
    isProcessing: boolean;
}

export const OrderDetails: React.FC<OrderDetailsProps> = ({ order, onAction, isProcessing }) => {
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

    return (
        <Card className="h-full border border-slate-100 shadow-sm flex flex-col bg-white">
            {/* Header */}
            <div className="p-6 border-b border-slate-100">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-xl font-light text-slate-900">Order Details</h2>
                        <p className="text-sm text-slate-500">{order.id} • {new Date(order.createdAt).toLocaleTimeString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                    </span>
                </div>

                <OrderActions order={order} onAction={onAction} isProcessing={isProcessing} />
            </div>

            {/* Content */}
            <div className="p-6 flex-1 overflow-y-auto space-y-8">
                {/* Customer Info */}
                <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Customer</h3>
                    <div className="bg-slate-50 p-4 rounded-xl space-y-3 border border-slate-100">
                        <div className="flex items-center gap-3 text-slate-700">
                            <User size={18} className="text-slate-400" />
                            <span className="font-medium">{order.customer.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <Phone size={18} className="text-slate-400" />
                            <span>{order.customer.phone}</span>
                        </div>
                        <div className="flex items-start gap-3 text-slate-700">
                            <MapPin size={18} className="text-slate-400 mt-0.5" />
                            <span>{order.customer.address}</span>
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Items</h3>
                    <div className="space-y-4">
                        {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                                <div className="flex gap-3">
                                    <div className="w-6 h-6 bg-slate-100 rounded flex items-center justify-center text-xs font-medium text-slate-600 flex-shrink-0">
                                        {item.quantity}x
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">{item.name}</p>
                                        {item.options && (
                                            <p className="text-xs text-slate-500 mt-1">{item.options.join(', ')}</p>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm font-medium text-slate-900">KES {item.price.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Summary */}
                <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Payment</h3>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-600">Subtotal</span>
                            <span className="font-medium text-slate-900">KES {order.subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-600">Delivery Fee</span>
                            <span className="font-medium text-slate-900">KES {order.deliveryFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-base font-semibold pt-3 border-t border-slate-100 mt-2">
                            <span className="text-slate-900">Total</span>
                            <span className="text-slate-900">KES {order.total.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500 mt-2 bg-green-50 p-2 rounded-lg text-green-700 w-fit">
                            <CreditCard size={14} />
                            <span>Paid via {order.paymentMethod}</span>
                        </div>
                    </div>
                </div>

                {/* Timeline / Additional Info */}
                {order.riderId && (
                    <div className="space-y-3">
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Delivery</h3>
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
                            <div className="p-2 bg-white rounded-full">
                                <Bike size={20} className="text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-blue-900">Rider Assigned</p>
                                <p className="text-xs text-blue-700">John Kamau • +254 712 345 678</p>
                            </div>
                        </div>
                    </div>
                )}

                {order.rejectionReason && (
                    <div className="space-y-3">
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cancellation</h3>
                        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                            <p className="text-sm font-medium text-red-900">Reason for Rejection</p>
                            <p className="text-sm text-red-700 mt-1">{order.rejectionReason}</p>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
};
