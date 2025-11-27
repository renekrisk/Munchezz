import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChefHat, Bike, MapPin, X } from 'lucide-react';
import { CardPremium } from '../../shared/variants/Card.premium';

interface OrderTrackerProps {
    orderId: string;
    onClose: () => void;
}

type OrderStatus = 'placed' | 'preparing' | 'delivering' | 'delivered';

export const OrderTracker: React.FC<OrderTrackerProps> = ({ orderId, onClose }) => {
    const [status, setStatus] = useState<OrderStatus>('placed');
    const [eta, setEta] = useState(35);

    // Simulate order progress
    useEffect(() => {
        const timers = [
            setTimeout(() => setStatus('preparing'), 3000),
            setTimeout(() => setStatus('delivering'), 8000),
            setTimeout(() => setStatus('delivered'), 15000),
        ];

        const etaInterval = setInterval(() => {
            setEta((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => {
            timers.forEach(clearTimeout);
            clearInterval(etaInterval);
        };
    }, []);

    const steps = [
        { id: 'placed', label: 'Order Placed', icon: CheckCircle2 },
        { id: 'preparing', label: 'Preparing', icon: ChefHat },
        { id: 'delivering', label: 'On the way', icon: Bike },
        { id: 'delivered', label: 'Delivered', icon: MapPin },
    ];

    const currentStepIndex = steps.findIndex(s => s.id === status);

    return (
        <div className="fixed bottom-4 right-4 z-40 w-full max-w-sm animate-in slide-in-from-bottom-10 duration-500">
            <CardPremium className="shadow-2xl border-munchezz-blue/20">
                <div className="p-4 bg-munchezz-blue text-white flex justify-between items-center">
                    <div>
                        <h3 className="font-bold">Order #{orderId}</h3>
                        <p className="text-blue-100 text-sm">
                            {status === 'delivered' ? 'Arrived!' : `Arriving in ${eta} mins`}
                        </p>
                    </div>
                    <button onClick={onClose} className="text-white/80 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="relative flex justify-between">
                        {/* Progress Line */}
                        <div className="absolute top-4 left-0 w-full h-0.5 bg-munchezz-lightgray -z-10" />
                        <div
                            className="absolute top-4 left-0 h-0.5 bg-munchezz-green -z-10 transition-all duration-1000"
                            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                        />

                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isCompleted = index <= currentStepIndex;
                            const isCurrent = index === currentStepIndex;

                            return (
                                <div key={step.id} className="flex flex-col items-center gap-2">
                                    <div
                                        className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500
                      ${isCompleted ? 'bg-munchezz-green text-white scale-110' : 'bg-munchezz-lightgray text-munchezz-midgray'}
                      ${isCurrent ? 'ring-4 ring-green-100' : ''}
                    `}
                                    >
                                        <Icon size={14} />
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase ${isCompleted ? 'text-munchezz-dark' : 'text-munchezz-midgray'}`}>
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </CardPremium>
        </div>
    );
};
