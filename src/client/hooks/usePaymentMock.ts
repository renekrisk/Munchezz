import { useState } from 'react';

export type PaymentMethod = 'COD' | 'MPESA' | 'CARD';

interface PaymentState {
    isProcessing: boolean;
    error: string | null;
    success: boolean;
    transactionId?: string;
}

export const usePaymentMock = () => {
    const [paymentState, setPaymentState] = useState<PaymentState>({
        isProcessing: false,
        error: null,
        success: false,
    });

    const initiatePayment = async (method: PaymentMethod, _amount: number, phoneNumber?: string) => {
        setPaymentState({ isProcessing: true, error: null, success: false });

        return new Promise<{ success: boolean; transactionId?: string }>((resolve) => {
            setTimeout(() => {
                // Simulate random failure for M-Pesa if no phone number provided (just as a check)
                if (method === 'MPESA' && !phoneNumber) {
                    const error = 'Phone number required for M-Pesa';
                    setPaymentState({ isProcessing: false, error, success: false });
                    resolve({ success: false });
                    return;
                }

                // Simulate success
                const transactionId = `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
                setPaymentState({
                    isProcessing: false,
                    error: null,
                    success: true,
                    transactionId,
                });
                resolve({ success: true, transactionId });
            }, 2000); // 2 second delay to simulate network/USSD
        });
    };

    const resetPayment = () => {
        setPaymentState({ isProcessing: false, error: null, success: false });
    };

    return {
        ...paymentState,
        initiatePayment,
        resetPayment,
    };
};
