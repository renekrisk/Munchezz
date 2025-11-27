import React, { useState } from 'react';
import { X, CreditCard, Smartphone, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { mockApi } from '../../lib/mockApi';

interface PayoutRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    availableBalance: number;
    onSuccess: () => void;
}

export const PayoutRequestModal: React.FC<PayoutRequestModalProps> = ({ isOpen, onClose, availableBalance, onSuccess }) => {
    const [amount, setAmount] = useState<number>(0);
    const [method, setMethod] = useState<'mpesa' | 'bank'>('mpesa');
    const [destination, setDestination] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (amount <= 0) {
            setError('Amount must be greater than 0');
            return;
        }
        if (amount > availableBalance) {
            setError('Insufficient funds');
            return;
        }
        if (!destination) {
            setError('Please enter a destination account/number');
            return;
        }

        setLoading(true);
        try {
            await mockApi.requestPayout('store1', amount, `${method === 'mpesa' ? 'M-Pesa' : 'Bank'} (${destination})`);
            setSuccess(true);
            setTimeout(() => {
                onSuccess();
                onClose();
                setSuccess(false);
                setAmount(0);
                setDestination('');
            }, 2000);
        } catch (err) {
            setError('Failed to process payout request');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                {success ? (
                    <div className="p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 animate-bounce">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Request Submitted!</h3>
                        <p className="text-slate-500 mt-2">Your payout of KES {amount.toLocaleString()} is being processed.</p>
                    </div>
                ) : (
                    <>
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900">Request Payout</h2>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                <X size={20} className="text-slate-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <p className="text-sm text-slate-500 mb-1">Available Balance</p>
                                <p className="text-2xl font-bold text-slate-900">KES {availableBalance.toLocaleString()}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Amount to Withdraw</label>
                                <div className="relative">
                                    <Input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(parseFloat(e.target.value))}
                                        className="pl-10 text-lg font-medium"
                                        placeholder="0.00"
                                        min="0"
                                        max={availableBalance}
                                    />
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">KES</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-slate-700">Payout Method</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setMethod('mpesa')}
                                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${method === 'mpesa' ? 'border-green-500 bg-green-50 text-green-700 ring-1 ring-green-500' : 'border-slate-200 hover:bg-slate-50'}`}
                                    >
                                        <Smartphone size={24} />
                                        <span className="text-sm font-medium">M-Pesa</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setMethod('bank')}
                                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${method === 'bank' ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}
                                    >
                                        <CreditCard size={24} />
                                        <span className="text-sm font-medium">Bank Transfer</span>
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">
                                    {method === 'mpesa' ? 'M-Pesa Number' : 'Account Number'}
                                </label>
                                <Input
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    placeholder={method === 'mpesa' ? 'e.g. 0712345678' : 'e.g. 1234567890'}
                                />
                            </div>

                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    {error}
                                </div>
                            )}

                            <div className="pt-2">
                                <Button type="submit" className="w-full py-3 text-lg" disabled={loading || amount <= 0}>
                                    {loading ? 'Processing...' : 'Confirm Request'}
                                </Button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};
