import React, { useState } from 'react';
import { Clock, X } from 'lucide-react';
import { Button } from '../../../shared/Button';
import { Input } from '../../../shared/Input';

interface AcceptOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (prepTime: number) => void;
    isProcessing: boolean;
}

export const AcceptOrderModal: React.FC<AcceptOrderModalProps> = ({ isOpen, onClose, onConfirm, isProcessing }) => {
    const [prepTime, setPrepTime] = useState('15');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-medium text-slate-900">Accept Order</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-slate-600 text-sm">
                        Set an estimated preparation time so the customer and rider know when to expect the order.
                    </p>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Prep Time (minutes)</label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <Input
                                type="number"
                                value={prepTime}
                                onChange={(e) => setPrepTime(e.target.value)}
                                className="pl-9"
                                min="5"
                                max="120"
                            />
                        </div>
                        <div className="flex gap-2 mt-2">
                            {['10', '15', '20', '30'].map(time => (
                                <button
                                    key={time}
                                    onClick={() => setPrepTime(time)}
                                    className={`px-3 py-1 text-xs rounded-full border transition-colors ${prepTime === time
                                            ? 'bg-slate-900 text-white border-slate-900'
                                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                        }`}
                                >
                                    {time} min
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                    <Button variant="outline" onClick={onClose} disabled={isProcessing}>Cancel</Button>
                    <Button
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => onConfirm(parseInt(prepTime))}
                        isLoading={isProcessing}
                    >
                        Confirm & Accept
                    </Button>
                </div>
            </div>
        </div>
    );
};
