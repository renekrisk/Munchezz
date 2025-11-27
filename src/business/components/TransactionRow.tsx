import React from 'react';
import { ArrowUpRight, ArrowDownLeft, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import type { LedgerEntry } from '../../lib/mockApi';

interface TransactionRowProps {
    transaction: LedgerEntry;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({ transaction }) => {
    const isCredit = transaction.amount > 0;
    const isPending = transaction.status === 'pending';
    const isFailed = transaction.status === 'failed';

    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-none group">
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCredit ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                    {isCredit ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                    <h4 className="text-sm font-medium text-slate-900">{transaction.description}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span>{new Date(transaction.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="capitalize">{transaction.type}</span>
                    </div>
                </div>
            </div>

            <div className="text-right">
                <div className={`font-bold ${isCredit ? 'text-green-600' : 'text-slate-900'}`}>
                    {isCredit ? '+' : ''} KES {Math.abs(transaction.amount).toLocaleString()}
                </div>
                <div className="flex items-center justify-end gap-1 mt-1">
                    {isPending && <span className="text-xs text-amber-600 flex items-center gap-1"><Clock size={12} /> Pending</span>}
                    {isFailed && <span className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={12} /> Failed</span>}
                    {transaction.status === 'completed' && <span className="text-xs text-slate-400 flex items-center gap-1"><CheckCircle size={12} /> Completed</span>}
                </div>
            </div>
        </div>
    );
};
