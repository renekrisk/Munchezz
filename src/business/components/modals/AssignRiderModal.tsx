import React, { useState, useEffect } from 'react';
import { Bike, X, Star, Phone } from 'lucide-react';
import { Button } from '../../../shared/Button';
import { mockApi } from '../../../lib/mockApi';
import type { Rider } from '../../../lib/mockApi';

interface AssignRiderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (riderId: string) => void;
    isProcessing: boolean;
}

export const AssignRiderModal: React.FC<AssignRiderModalProps> = ({ isOpen, onClose, onConfirm, isProcessing }) => {
    const [riders, setRiders] = useState<Rider[]>([]);
    const [selectedRiderId, setSelectedRiderId] = useState<string | null>(null);
    const [isLoadingRiders, setIsLoadingRiders] = useState(false);

    useEffect(() => {
        if (isOpen) {
            loadRiders();
        }
    }, [isOpen]);

    const loadRiders = async () => {
        setIsLoadingRiders(true);
        try {
            const data = await mockApi.getRiders();
            setRiders(data);
        } catch (error) {
            console.error('Failed to load riders:', error);
        } finally {
            setIsLoadingRiders(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-medium text-slate-900">Assign Rider</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    {isLoadingRiders ? (
                        <div className="flex justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {riders.map(rider => (
                                <div
                                    key={rider.id}
                                    onClick={() => rider.status === 'Available' && setSelectedRiderId(rider.id)}
                                    className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedRiderId === rider.id
                                        ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                                        : rider.status === 'Available'
                                            ? 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                            : 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 rounded-full">
                                                <Bike size={20} className="text-slate-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-slate-900">{rider.name}</h4>
                                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                                                    <span>{rider.rating}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${rider.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'
                                            }`}>
                                            {rider.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 ml-11">
                                        <Phone size={12} />
                                        {rider.phone}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                    <Button variant="outline" onClick={onClose} disabled={isProcessing}>Cancel</Button>
                    <Button
                        className="bg-slate-900 text-white hover:bg-slate-800"
                        onClick={() => selectedRiderId && onConfirm(selectedRiderId)}
                        isLoading={isProcessing}
                        disabled={!selectedRiderId}
                    >
                        Assign Rider
                    </Button>
                </div>
            </div>
        </div>
    );
};
