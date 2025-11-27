import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '../../../shared/Button';

interface RejectOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (reason: string) => void;
    isProcessing: boolean;
}

export const RejectOrderModal: React.FC<RejectOrderModalProps> = ({ isOpen, onClose, onConfirm, isProcessing }) => {
    const [reason, setReason] = useState('');

    if (!isOpen) return null;

    const reasons = [
        'Out of stock',
        'Too busy / Kitchen full',
        'Closing soon',
        'Cannot fulfill special request'
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-red-50">
                    <div className="flex items-center gap-2 text-red-700">
                        <AlertTriangle size={20} />
                        <h3 className="text-lg font-medium">Reject Order</h3>
                    </div>
                    <button onClick={onClose} className="text-red-400 hover:text-red-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-slate-600 text-sm">
                        Please select a reason for rejecting this order. This will be sent to the customer.
                    </p>

                    <div className="space-y-2">
                        {reasons.map(r => (
                            <label key={r} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                                <input
                                    type="radio"
                                    name="rejectReason"
                                    value={r}
                                    checked={reason === r}
                                    onChange={(e) => setReason(e.target.value)}
                                    className="text-red-600 focus:ring-red-500"
                                />
                                <span className="text-sm text-slate-700">{r}</span>
                            </label>
                        ))}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Other Reason</label>
                        <textarea
                            className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-red-100 focus:border-red-400 focus:outline-none transition-all min-h-[80px]"
                            placeholder="Type a custom reason..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                    <Button variant="outline" onClick={onClose} disabled={isProcessing}>Cancel</Button>
                    <Button
                        className="bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => onConfirm(reason)}
                        isLoading={isProcessing}
                        disabled={!reason}
                    >
                        Reject Order
                    </Button>
                </div>
            </div>
        </div>
    );
};
