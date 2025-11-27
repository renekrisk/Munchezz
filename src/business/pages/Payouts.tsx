import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Clock, Download, ArrowRight } from 'lucide-react';
import { mockApi } from '../../lib/mockApi';
import type { Balance, LedgerEntry, PayoutEntry } from '../../lib/mockApi';
import { Button } from '../../shared/Button';
import { Card } from '../../shared/Card';
import { TransactionRow } from '../components/TransactionRow';
import { PayoutRequestModal } from '../components/PayoutRequestModal';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

export const PayoutsPage: React.FC = () => {
    const [balance, setBalance] = useState<Balance | null>(null);
    const [ledger, setLedger] = useState<LedgerEntry[]>([]);
    const [payouts, setPayouts] = useState<PayoutEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [balanceData, ledgerData, payoutData] = await Promise.all([
                mockApi.getBalance('store1'),
                mockApi.getLedger('store1'),
                mockApi.getPayoutHistory('store1')
            ]);
            setBalance(balanceData);
            setLedger(ledgerData);
            setPayouts(payoutData);
        } catch (error) {
            console.error('Failed to load payout data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Mock Chart Data
    const chartData = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return {
            name: date.toLocaleDateString('en-US', { weekday: 'short' }),
            value: Math.floor(Math.random() * 5000) + 2000
        };
    });

    const handleDownloadStatement = () => {
        alert('Downloading statement... (Mock)');
    };

    if (loading || !balance) {
        return <div className="p-8 text-center text-slate-500">Loading financial data...</div>;
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Earnings & Payouts</h1>
                    <p className="text-slate-500 mt-1">Track your revenue and request withdrawals.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" onClick={handleDownloadStatement}>
                        <Download size={18} className="mr-2" />
                        Statement
                    </Button>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        Request Payout
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-6 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-sm font-medium mb-1">Available Balance</p>
                        <h3 className="text-3xl font-bold">KES {balance.available.toLocaleString()}</h3>
                    </div>
                    <div className="absolute right-4 top-4 p-3 bg-white/10 rounded-xl">
                        <DollarSign className="text-white" size={24} />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
                </Card>

                <Card className="p-6 border-none shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Pending Payouts</p>
                            <h3 className="text-2xl font-bold text-slate-900">KES {balance.pending.toLocaleString()}</h3>
                        </div>
                        <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                            <Clock size={20} />
                        </div>
                    </div>
                </Card>

                <Card className="p-6 border-none shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Total Earned (Month)</p>
                            <h3 className="text-2xl font-bold text-slate-900">KES {balance.totalMonth.toLocaleString()}</h3>
                        </div>
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                            <TrendingUp size={20} />
                        </div>
                    </div>
                </Card>

                <Card className="p-6 border-none shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Fees Paid</p>
                            <h3 className="text-2xl font-bold text-slate-900">KES {balance.feesPaid.toLocaleString()}</h3>
                        </div>
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                            <DollarSign size={20} />
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Earnings Chart */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-6 border-none shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-6">Revenue Trends (Last 7 Days)</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#1A73E8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(value) => `K${value / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Revenue']}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#1A73E8" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card className="border-none shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
                            <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                                View All <ArrowRight size={16} />
                            </button>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {ledger.map((entry) => (
                                <TransactionRow key={entry.id} transaction={entry} />
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Payout History */}
                <div className="space-y-6">
                    <Card className="p-6 border-none shadow-sm h-full">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Payout History</h3>
                        <div className="space-y-4">
                            {payouts.map((payout) => (
                                <div key={payout.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">KES {payout.amount.toLocaleString()}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{new Date(payout.date).toLocaleDateString()}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">{payout.destination}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${payout.status === 'paid' || payout.status === 'approved' ? 'bg-green-100 text-green-700' :
                                        payout.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                        {payout.status}
                                    </span>
                                </div>
                            ))}
                            {payouts.length === 0 && (
                                <p className="text-center text-slate-500 text-sm py-8">No payout history yet.</p>
                            )}
                        </div>
                    </Card>
                </div>
            </div>

            <PayoutRequestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                availableBalance={balance.available}
                onSuccess={loadData}
            />
        </div>
    );
};
