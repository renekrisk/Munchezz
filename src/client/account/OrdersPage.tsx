import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import type { OrderStatus } from '../data/mockData';
import { Card } from '../../shared/Card';

export const OrdersPage: React.FC = () => {
    const { orders } = useUser();
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-700';
            case 'on_the_way': return 'bg-blue-100 text-blue-700';
            case 'preparing': return 'bg-yellow-100 text-yellow-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getStatusSteps = (status: OrderStatus) => {
        const steps = ['pending', 'preparing', 'on_the_way', 'delivered'];
        const currentIndex = steps.indexOf(status);
        return steps.map((step, idx) => ({
            label: step.replace('_', ' '),
            completed: idx <= currentIndex
        }));
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08
            }
        }
    };

    return (
        <div>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Orders</h1>
                <p className="text-slate-600">View your order history and track active orders</p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-4"
            >
                {orders.map((order) => (
                    <motion.div key={order.id} variants={fadeInUp}>
                        <Card className="p-6">
                            <div
                                className="cursor-pointer"
                                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900">{order.storeName}</h3>
                                        <p className="text-sm text-slate-500">
                                            {new Date(order.createdAt).toLocaleDateString('en-KE', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                        {order.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-600">
                                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                                        </p>
                                        <p className="text-lg font-bold text-primary">
                                            KES {order.totalKes.toLocaleString()}
                                        </p>
                                    </div>
                                    <svg
                                        className={`w-5 h-5 text-slate-400 transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Expanded Details */}
                            {expandedOrder === order.id && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-6 pt-6 border-t border-slate-200"
                                >
                                    {/* Order Items */}
                                    <div className="mb-6">
                                        <h4 className="text-sm font-semibold text-slate-900 mb-3">Items</h4>
                                        <div className="space-y-2">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="flex justify-between text-sm">
                                                    <span className="text-slate-600">
                                                        {item.quantity}x {item.name}
                                                    </span>
                                                    <span className="font-medium text-slate-900">
                                                        KES {(item.priceKes * item.quantity).toLocaleString()}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Order Summary */}
                                    <div className="mb-6 space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Subtotal</span>
                                            <span className="font-medium">KES {order.subtotalKes.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Delivery Fee</span>
                                            <span className="font-medium">KES {order.deliveryFeeKes}</span>
                                        </div>
                                        <div className="flex justify-between pt-2 border-t border-slate-200">
                                            <span className="font-semibold text-slate-900">Total</span>
                                            <span className="font-bold text-primary">KES {order.totalKes.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Tracking (for active orders) */}
                                    {(order.status === 'on_the_way' || order.status === 'preparing') && (
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900 mb-4">Order Tracking</h4>
                                            <div className="flex items-center justify-between">
                                                {getStatusSteps(order.status).map((step, idx) => (
                                                    <div key={idx} className="flex flex-col items-center flex-1">
                                                        <div
                                                            className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'
                                                                }`}
                                                        >
                                                            {step.completed ? '✓' : idx + 1}
                                                        </div>
                                                        <span className="text-xs text-slate-600 mt-2 capitalize text-center">
                                                            {step.label}
                                                        </span>
                                                        {idx < 3 && (
                                                            <div
                                                                className={`h-1 w-full mt-4 ${step.completed ? 'bg-primary' : 'bg-slate-200'
                                                                    }`}
                                                            />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};
