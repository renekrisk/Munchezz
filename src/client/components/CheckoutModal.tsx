import React, { useState } from 'react';
import { X, CreditCard, Wallet, Banknote, MapPin, Clock, Edit2, Check } from 'lucide-react';
import { useCart } from '../shop/hooks/useCart';
import { usePaymentMock } from '../hooks/usePaymentMock';
import type { PaymentMethod } from '../hooks/usePaymentMock';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const { items, getCartTotal, clearCart } = useCart();
    const { initiatePayment, isProcessing, error } = usePaymentMock();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
    const [address, setAddress] = useState('123 Main St, Nairobi');
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [deliveryTime, setDeliveryTime] = useState('ASAP');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [tip, setTip] = useState(0);

    const deliveryFee = 150;
    const subtotal = getCartTotal();
    const finalTotal = subtotal + deliveryFee + tip;

    const handleCheckout = async () => {
        const result = await initiatePayment(paymentMethod, finalTotal);
        if (result.success && result.transactionId) {
            clearCart();
            onSuccess(result.transactionId);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full sm:max-w-2xl sm:rounded-3xl rounded-t-3xl max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 animate-slide-up">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-munchezz-blue to-blue-600 text-white p-6 sm:rounded-t-3xl rounded-t-3xl flex justify-between items-center shadow-lg">
                    <h2 className="text-2xl font-bold">Checkout</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-all duration-300 hover:rotate-90"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Order Summary */}
                    <section className="bg-gradient-to-br from-munchezz-offwhite to-white p-5 rounded-2xl border border-munchezz-lightgray/50 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-munchezz-blue/10 rounded-lg flex items-center justify-center">
                                <Check size={16} className="text-munchezz-blue" />
                            </div>
                            Order Summary
                        </h3>
                        <div className="space-y-3">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between items-center py-2 border-b border-munchezz-lightgray/30 last:border-0">
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm text-munchezz-dark">{item.name}</p>
                                        <p className="text-xs text-munchezz-midgray">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-bold text-munchezz-blue">KES {item.price * item.quantity}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Delivery Address */}
                    <section className="bg-gradient-to-br from-green-50 to-white p-5 rounded-2xl border border-green-100 shadow-sm">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="font-bold text-lg text-munchezz-dark flex items-center gap-2">
                                <div className="w-8 h-8 bg-munchezz-green/10 rounded-lg flex items-center justify-center">
                                    <MapPin size={16} className="text-munchezz-green" />
                                </div>
                                Delivery Address
                            </h3>
                            <button
                                onClick={() => setIsEditingAddress(!isEditingAddress)}
                                className="text-munchezz-blue hover:text-blue-700 transition-colors p-2 hover:bg-blue-50 rounded-lg"
                            >
                                <Edit2 size={16} />
                            </button>
                        </div>
                        {isEditingAddress ? (
                            <input
                                type="text"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="w-full px-4 py-2.5 border border-munchezz-lightgray rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-green/30 focus:border-munchezz-green transition-all"
                                placeholder="Enter delivery address"
                            />
                        ) : (
                            <p className="text-munchezz-midgray bg-white px-4 py-2.5 rounded-xl border border-green-100">{address}</p>
                        )}
                    </section>

                    {/* Delivery Time */}
                    <section className="bg-gradient-to-br from-orange-50 to-white p-5 rounded-2xl border border-orange-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-3 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
                                <Clock size={16} className="text-orange-500" />
                            </div>
                            Delivery Time
                        </h3>
                        <div className="flex gap-3">
                            {['ASAP', '30 min', '1 hour', '2 hours'].map((time) => (
                                <button
                                    key={time}
                                    onClick={() => setDeliveryTime(time)}
                                    className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${deliveryTime === time
                                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                                        : 'bg-white text-munchezz-dark border border-orange-100 hover:border-orange-300 hover:bg-orange-50'
                                        }`}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Payment Method */}
                    <section className="bg-gradient-to-br from-purple-50 to-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                <Wallet size={16} className="text-purple-500" />
                            </div>
                            Payment Method
                        </h3>
                        <div className="space-y-3">
                            {[
                                { method: 'COD' as PaymentMethod, icon: Banknote, label: 'Cash on Delivery', desc: 'Pay when you receive' },
                                { method: 'MPESA' as PaymentMethod, icon: Wallet, label: 'M-Pesa', desc: 'Mobile money payment' },
                                { method: 'CARD' as PaymentMethod, icon: CreditCard, label: 'Card Payment', desc: 'Debit or Credit card' },
                            ].map(({ method, icon: Icon, label, desc }) => (
                                <button
                                    key={method}
                                    onClick={() => setPaymentMethod(method)}
                                    className={`w-full p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 ${paymentMethod === method
                                        ? 'border-purple-500 bg-purple-50 shadow-lg shadow-purple-100'
                                        : 'border-purple-100 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === method ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-600'
                                        }`}>
                                        <Icon size={24} />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <p className="font-bold text-munchezz-dark">{label}</p>
                                        <p className="text-xs text-munchezz-midgray">{desc}</p>
                                    </div>
                                    {paymentMethod === method && (
                                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                                            <Check size={14} className="text-white" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Tip */}
                    <section className="bg-gradient-to-br from-yellow-50 to-white p-5 rounded-2xl border border-yellow-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-3 text-munchezz-dark">Add a Tip (Optional)</h3>
                        <div className="flex gap-3">
                            {[0, 20, 50, 100].map((amount) => (
                                <button
                                    key={amount}
                                    onClick={() => setTip(amount)}
                                    className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${tip === amount
                                        ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-200'
                                        : 'bg-white text-munchezz-dark border border-yellow-100 hover:border-yellow-300 hover:bg-yellow-50'
                                        }`}
                                >
                                    {amount === 0 ? 'No Tip' : `KES ${amount}`}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Special Instructions */}
                    <section>
                        <label className="block font-bold text-sm mb-2 text-munchezz-dark">Special Instructions</label>
                        <textarea
                            value={specialInstructions}
                            onChange={(e) => setSpecialInstructions(e.target.value)}
                            placeholder="Add delivery notes, allergies, etc..."
                            className="w-full px-4 py-3 border border-munchezz-lightgray rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-blue/30 focus:border-munchezz-blue transition-all resize-none"
                            rows={3}
                        />
                    </section>

                    {/* Price Breakdown */}
                    <section className="bg-gradient-to-br from-munchezz-offwhite to-white p-5 rounded-2xl border-2 border-munchezz-blue/20 shadow-lg">
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-munchezz-midgray">
                                <span>Subtotal</span>
                                <span>KES {subtotal}</span>
                            </div>
                            <div className="flex justify-between text-munchezz-midgray">
                                <span>Delivery Fee</span>
                                <span>KES {deliveryFee}</span>
                            </div>
                            {tip > 0 && (
                                <div className="flex justify-between text-munchezz-midgray">
                                    <span>Tip</span>
                                    <span>KES {tip}</span>
                                </div>
                            )}
                            <div className="border-t-2 border-dashed border-munchezz-lightgray pt-2 mt-2"></div>
                            <div className="flex justify-between text-xl font-bold text-munchezz-dark">
                                <span>Total</span>
                                <span className="text-munchezz-blue">KES {finalTotal}</span>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleCheckout}
                            disabled={isProcessing}
                            className="w-full bg-gradient-to-r from-munchezz-blue to-blue-600 text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-blue-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                        >
                            {isProcessing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Processing...
                                </span>
                            ) : (
                                `Place Order • KES ${finalTotal}`
                            )}
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
};
