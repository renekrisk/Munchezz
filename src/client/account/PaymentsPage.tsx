import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import type { PaymentMethodType } from '../data/mockData';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

export const PaymentsPage: React.FC = () => {
    const { paymentMethods, addPaymentMethod, removePaymentMethod, setDefaultPaymentMethod } = useUser();
    const [isAdding, setIsAdding] = useState(false);
    const [newMethod, setNewMethod] = useState<{ type: PaymentMethodType; label: string }>({
        type: 'mpesa',
        label: ''
    });

    const handleAddMethod = (e: React.FormEvent) => {
        e.preventDefault();
        addPaymentMethod(newMethod);
        setNewMethod({ type: 'mpesa', label: '' });
        setIsAdding(false);
    };

    const getMethodIcon = (type: PaymentMethodType) => {
        switch (type) {
            case 'mpesa':
                return '📱';
            case 'card':
                return '💳';
            case 'cash_on_delivery':
                return '💵';
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="mb-8"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Methods</h1>
                        <p className="text-slate-600">Manage your payment options</p>
                    </div>
                    <Button onClick={() => setIsAdding(!isAdding)}>
                        {isAdding ? 'Cancel' : 'Add Payment Method'}
                    </Button>
                </div>
            </motion.div>

            {/* Add Payment Form */}
            {isAdding && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-6"
                >
                    <Card className="p-6">
                        <form onSubmit={handleAddMethod} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                                <select
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    value={newMethod.type}
                                    onChange={(e) => setNewMethod({ ...newMethod, type: e.target.value as PaymentMethodType })}
                                >
                                    <option value="mpesa">M-Pesa</option>
                                    <option value="card">Credit/Debit Card</option>
                                    <option value="cash_on_delivery">Cash on Delivery</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Label</label>
                                <Input
                                    type="text"
                                    placeholder={
                                        newMethod.type === 'mpesa'
                                            ? 'e.g., M-Pesa (0712 345 678)'
                                            : newMethod.type === 'card'
                                                ? 'e.g., Visa •••• 4242'
                                                : 'Cash on Delivery'
                                    }
                                    value={newMethod.label}
                                    onChange={(e) => setNewMethod({ ...newMethod, label: e.target.value })}
                                    required
                                />
                            </div>
                            <Button type="submit">Save Payment Method</Button>
                        </form>
                    </Card>
                </motion.div>
            )}

            {/* Payment Methods List */}
            <div className="space-y-4">
                {paymentMethods.map((method) => (
                    <motion.div
                        key={method.id}
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                    >
                        <Card className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl">{getMethodIcon(method.type)}</span>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-lg font-semibold text-slate-900">{method.label}</h3>
                                            {method.isDefault && (
                                                <span className="px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                                                    Default
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-600 capitalize">
                                            {method.type.replace('_', ' ')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    {!method.isDefault && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setDefaultPaymentMethod(method.id)}
                                        >
                                            Set Default
                                        </Button>
                                    )}
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removePaymentMethod(method.id)}
                                        className="text-red-600 hover:bg-red-50"
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
