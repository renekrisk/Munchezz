import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';

export const AccountOverview: React.FC = () => {
    const navigate = useNavigate();
    const { orders, addresses, paymentMethods } = useUser();

    const activeOrder = orders.find(o => o.status === 'on_the_way' || o.status === 'preparing');
    const defaultAddress = addresses.find(a => a.isDefault);
    const defaultPayment = paymentMethods.find(p => p.isDefault);
    const completedOrders = orders.filter(o => o.status === 'delivered').length;

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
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
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Account Overview</h1>
                <p className="text-slate-600">Manage your profile, orders, and preferences</p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                {/* Active Order */}
                {activeOrder && (
                    <motion.div variants={fadeInUp}>
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-900">Active Order</h3>
                                <span className="px-3 py-1 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                                    {activeOrder.status.replace('_', ' ').toUpperCase()}
                                </span>
                            </div>
                            <p className="text-slate-600 mb-2">{activeOrder.storeName}</p>
                            <p className="text-sm text-slate-500 mb-4">
                                {activeOrder.items.length} items • KES {activeOrder.totalKes.toLocaleString()}
                            </p>
                            <Button
                                onClick={() => navigate('/account/orders')}
                                variant="outline"
                                className="w-full"
                            >
                                Track Order
                            </Button>
                        </Card>
                    </motion.div>
                )}

                {/* Total Orders */}
                <motion.div variants={fadeInUp}>
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Total Orders</h3>
                        <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-4xl font-bold text-primary">{completedOrders}</span>
                            <span className="text-slate-600">completed</span>
                        </div>
                        <Button
                            onClick={() => navigate('/account/orders')}
                            variant="outline"
                            className="w-full"
                        >
                            View All Orders
                        </Button>
                    </Card>
                </motion.div>

                {/* Default Address */}
                <motion.div variants={fadeInUp}>
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Default Address</h3>
                        {defaultAddress ? (
                            <>
                                <p className="font-medium text-slate-900 mb-1">{defaultAddress.label}</p>
                                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{defaultAddress.details}</p>
                                <Button
                                    onClick={() => navigate('/account/addresses')}
                                    variant="outline"
                                    className="w-full"
                                >
                                    Manage Addresses
                                </Button>
                            </>
                        ) : (
                            <>
                                <p className="text-slate-600 mb-4">No default address set</p>
                                <Button
                                    onClick={() => navigate('/account/addresses')}
                                    className="w-full"
                                >
                                    Add Address
                                </Button>
                            </>
                        )}
                    </Card>
                </motion.div>

                {/* Default Payment */}
                <motion.div variants={fadeInUp}>
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Default Payment</h3>
                        {defaultPayment ? (
                            <>
                                <p className="font-medium text-slate-900 mb-1">{defaultPayment.label}</p>
                                <p className="text-sm text-slate-600 mb-4 capitalize">{defaultPayment.type.replace('_', ' ')}</p>
                                <Button
                                    onClick={() => navigate('/account/payments')}
                                    variant="outline"
                                    className="w-full"
                                >
                                    Manage Payments
                                </Button>
                            </>
                        ) : (
                            <>
                                <p className="text-slate-600 mb-4">No default payment method</p>
                                <Button
                                    onClick={() => navigate('/account/payments')}
                                    className="w-full"
                                >
                                    Add Payment Method
                                </Button>
                            </>
                        )}
                    </Card>
                </motion.div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="mt-8"
            >
                <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Button
                        onClick={() => navigate('/account/profile')}
                        variant="outline"
                        className="justify-start"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Edit Profile
                    </Button>
                    <Button
                        onClick={() => navigate('/account/orders')}
                        variant="outline"
                        className="justify-start"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        View Orders
                    </Button>
                    <Button
                        onClick={() => navigate('/account/settings')}
                        variant="outline"
                        className="justify-start"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                    </Button>
                </div>
            </motion.div>
        </div>
    );
};
