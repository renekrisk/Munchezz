import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '../../../shared/Button';

interface ReadyOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    isProcessing: boolean;
}

export const ReadyOrderModal: React.FC<ReadyOrderModalProps> = ({ isOpen, onClose, onConfirm, isProcessing }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">
                <div className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-xl font-medium text-slate-900 mb-2">Mark Order as Ready?</h3>
                    <p className="text-slate-500 text-sm mb-6">
                        This will notify the rider (or customer) that the order is packed and ready for pickup.
                    </p>

                    <div className="flex gap-3">
                        <Button variant="outline" className="flex-1" onClick={onClose} disabled={isProcessing}>Cancel</Button>
                        <Button
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                            onClick={onConfirm}
                            isLoading={isProcessing}
                        >
                            Confirm Ready
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
