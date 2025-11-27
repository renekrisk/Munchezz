import React from 'react';
import { Search, Download, Wallet, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';

// Mock Data
const payouts = [
    { id: 'PAY-001', business: 'Burger King', amount: 'KES 45,000', lastPayout: '2024-02-15', status: 'Pending', due: 'KES 12,000' },
    { id: 'PAY-002', business: 'Healthy Greens', amount: 'KES 28,500', lastPayout: '2024-02-14', status: 'Paid', due: 'KES 0' },
    { id: 'PAY-003', business: 'City Pharmacy', amount: 'KES 15,200', lastPayout: '2024-02-18', status: 'Processing', due: 'KES 5,000' },
    { id: 'PAY-004', business: 'Pizza Hut', amount: 'KES 62,000', lastPayout: '2024-02-10', status: 'Paid', due: 'KES 8,500' },
];

export const PayoutsPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Payouts</h1>
                    <p className="text-slate-500 mt-1">Manage business payouts and financial records.</p>
                </div>
                <Button className="bg-primary hover:bg-blue-800 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border-none shadow-sm bg-gradient-to-br from-primary to-blue-600 text-white">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                            <Wallet className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <h3 className="text-blue-100 text-sm font-medium mb-1">Total Paid Out</h3>
                    <p className="text-3xl font-bold text-white">KES 1.2M</p>
                </Card>
                <Card className="p-6 border-none shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-amber-100">
                            <Clock className="w-6 h-6 text-amber-600" />
                        </div>
                    </div>
                    <h3 className="text-slate-500 text-sm font-medium mb-1">Pending Payouts</h3>
                    <p className="text-3xl font-bold text-slate-900">KES 450k</p>
                </Card>
                <Card className="p-6 border-none shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-green-100">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                    <h3 className="text-slate-500 text-sm font-medium mb-1">Completed Transactions</h3>
                    <p className="text-3xl font-bold text-slate-900">1,450</p>
                </Card>
            </div>

            <Card className="border-none shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4 bg-white">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search businesses..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Business</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Payout</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount Paid</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Due Amount</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {payouts.map((payout) => (
                                <tr key={payout.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="font-bold text-slate-900">{payout.business}</div>
                                        <div className="text-xs text-slate-500">{payout.id}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {payout.lastPayout}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                        {payout.amount}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                                        {payout.due}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${payout.status === 'Paid' ? 'bg-green-100 text-green-800' :
                                                payout.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {payout.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="text-xs h-8"
                                            disabled={payout.due === 'KES 0'}
                                        >
                                            Trigger Payout
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
