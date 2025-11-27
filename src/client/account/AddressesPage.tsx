import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

export const AddressesPage: React.FC = () => {
    const { addresses, addAddress, removeAddress, setDefaultAddress } = useUser();
    const [isAdding, setIsAdding] = useState(false);
    const [newAddress, setNewAddress] = useState({ label: '', details: '' });

    const handleAddAddress = (e: React.FormEvent) => {
        e.preventDefault();
        addAddress(newAddress);
        setNewAddress({ label: '', details: '' });
        setIsAdding(false);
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
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Addresses</h1>
                        <p className="text-slate-600">Manage your delivery addresses</p>
                    </div>
                    <Button onClick={() => setIsAdding(!isAdding)}>
                        {isAdding ? 'Cancel' : 'Add Address'}
                    </Button>
                </div>
            </motion.div>

            {/* Add Address Form */}
            {isAdding && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-6"
                >
                    <Card className="p-6">
                        <form onSubmit={handleAddAddress} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Label</label>
                                <Input
                                    type="text"
                                    placeholder="e.g., Home, Work, Campus"
                                    value={newAddress.label}
                                    onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Details</label>
                                <textarea
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    rows={3}
                                    placeholder="Full address details..."
                                    value={newAddress.details}
                                    onChange={(e) => setNewAddress({ ...newAddress, details: e.target.value })}
                                    required
                                />
                            </div>
                            <Button type="submit">Save Address</Button>
                        </form>
                    </Card>
                </motion.div>
            )}

            {/* Address List */}
            <div className="space-y-4">
                {addresses.map((address) => (
                    <motion.div
                        key={address.id}
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                    >
                        <Card className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="text-lg font-semibold text-slate-900">{address.label}</h3>
                                        {address.isDefault && (
                                            <span className="px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                                                Default
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-slate-600">{address.details}</p>
                                </div>
                                <div className="flex gap-2">
                                    {!address.isDefault && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setDefaultAddress(address.id)}
                                        >
                                            Set Default
                                        </Button>
                                    )}
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeAddress(address.id)}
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
