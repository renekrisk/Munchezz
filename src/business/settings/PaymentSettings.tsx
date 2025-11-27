import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { ToggleSwitch } from './components/ToggleSwitch';

interface BankAccount {
    id: string;
    bankName: string;
    accountNumber: string;
    accountName: string;
}

interface PaymentSettingsData {
    methods: {
        cash: boolean;
        card: boolean;
        mpesa: boolean;
    };
    bankAccounts: BankAccount[];
    mpesaShortcode: string;
    payoutSchedule: 'weekly' | 'biweekly' | 'monthly';
}

const INITIAL_DATA: PaymentSettingsData = {
    methods: {
        cash: true,
        card: true,
        mpesa: true
    },
    bankAccounts: [
        { id: '1', bankName: 'KCB Bank', accountNumber: '1234567890', accountName: 'Burger King Ltd' }
    ],
    mpesaShortcode: '522533',
    payoutSchedule: 'weekly'
};

export const PaymentSettings: React.FC = () => {
    const [data, setData] = useState<PaymentSettingsData>(INITIAL_DATA);
    const [saving, setSaving] = useState(false);
    const [showAddBank, setShowAddBank] = useState(false);
    const [newBank, setNewBank] = useState({ bankName: '', accountNumber: '', accountName: '' });

    useEffect(() => {
        const saved = localStorage.getItem('settings_payment');
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load payment settings');
            }
        }
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (Math.random() < 0.03) reject(new Error('Failed'));
                    else resolve(true);
                }, 800);
            });
            localStorage.setItem('settings_payment', JSON.stringify(data));
            alert('Payment settings saved successfully!');
        } catch (error) {
            alert('Failed to save settings. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const addBankAccount = () => {
        if (!newBank.bankName || !newBank.accountNumber || !newBank.accountName) {
            alert('Please fill all bank account fields');
            return;
        }
        const account: BankAccount = {
            id: Date.now().toString(),
            ...newBank
        };
        setData({ ...data, bankAccounts: [...data.bankAccounts, account] });
        setNewBank({ bankName: '', accountNumber: '', accountName: '' });
        setShowAddBank(false);
    };

    const removeBankAccount = (id: string) => {
        if (confirm('Remove this bank account?')) {
            setData({ ...data, bankAccounts: data.bankAccounts.filter(acc => acc.id !== id) });
        }
    };

    const maskAccountNumber = (number: string) => {
        if (number.length <= 4) return number;
        return '****' + number.slice(-4);
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Payment Methods</h2>
                <div className="space-y-3">
                    <ToggleSwitch
                        enabled={data.methods.cash}
                        onChange={(enabled) => setData({ ...data, methods: { ...data.methods, cash: enabled } })}
                        label="Cash on Delivery"
                        description="Accept cash payments"
                    />
                    <ToggleSwitch
                        enabled={data.methods.card}
                        onChange={(enabled) => setData({ ...data, methods: { ...data.methods, card: enabled } })}
                        label="Card Payments"
                        description="Accept credit/debit card payments"
                    />
                    <ToggleSwitch
                        enabled={data.methods.mpesa}
                        onChange={(enabled) => setData({ ...data, methods: { ...data.methods, mpesa: enabled } })}
                        label="M-Pesa"
                        description="Accept M-Pesa mobile money"
                    />
                </div>
            </div>

            {data.methods.mpesa && (
                <div>
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">M-Pesa Configuration</h2>
                    <div className="max-w-md">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Paybill/Till Number</label>
                        <Input
                            value={data.mpesaShortcode}
                            onChange={(e) => setData({ ...data, mpesaShortcode: e.target.value })}
                            placeholder="522533"
                        />
                    </div>
                </div>
            )}

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Bank Accounts</h2>
                <div className="space-y-3">
                    {data.bankAccounts.map(account => (
                        <div key={account.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                            <div>
                                <div className="font-medium text-slate-900">{account.bankName}</div>
                                <div className="text-sm text-slate-500">{account.accountName}</div>
                                <div className="text-sm text-slate-400">{maskAccountNumber(account.accountNumber)}</div>
                            </div>
                            <button
                                onClick={() => removeBankAccount(account.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    {showAddBank ? (
                        <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg space-y-3">
                            <Input
                                placeholder="Bank Name"
                                value={newBank.bankName}
                                onChange={(e) => setNewBank({ ...newBank, bankName: e.target.value })}
                            />
                            <Input
                                placeholder="Account Number"
                                value={newBank.accountNumber}
                                onChange={(e) => setNewBank({ ...newBank, accountNumber: e.target.value })}
                            />
                            <Input
                                placeholder="Account Name"
                                value={newBank.accountName}
                                onChange={(e) => setNewBank({ ...newBank, accountName: e.target.value })}
                            />
                            <div className="flex gap-2">
                                <Button size="sm" onClick={addBankAccount}>Add Account</Button>
                                <Button size="sm" variant="outline" onClick={() => setShowAddBank(false)}>Cancel</Button>
                            </div>
                        </div>
                    ) : (
                        <Button variant="outline" onClick={() => setShowAddBank(true)}>
                            <Plus size={18} className="mr-2" />
                            Add Bank Account
                        </Button>
                    )}
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Payout Schedule</h2>
                <div className="space-y-2">
                    {[
                        { value: 'weekly', label: 'Weekly', description: 'Receive payouts every week' },
                        { value: 'biweekly', label: 'Bi-weekly', description: 'Receive payouts every 2 weeks' },
                        { value: 'monthly', label: 'Monthly', description: 'Receive payouts once a month' }
                    ].map(schedule => (
                        <label key={schedule.value} className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                            <input
                                type="radio"
                                name="payoutSchedule"
                                value={schedule.value}
                                checked={data.payoutSchedule === schedule.value}
                                onChange={(e) => setData({ ...data, payoutSchedule: e.target.value as any })}
                                className="mt-1"
                            />
                            <div>
                                <div className="font-medium text-slate-900">{schedule.label}</div>
                                <div className="text-sm text-slate-500">{schedule.description}</div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-slate-200">
                <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white">
                    {saving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save size={18} className="mr-2" />
                            Save Settings
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};
