import React, { useState } from 'react';
import { X, MapPin, Clock, CreditCard, Wallet, Banknote, Tag, Heart, ChevronRight, Check } from 'lucide-react';
import { useCart } from '../shop/hooks/useCart';
import { usePaymentMock } from '../hooks/usePaymentMock';
import type { PaymentMethod } from '../hooks/usePaymentMock';
import { ButtonPrimary } from '../../shared/variants/Button.primary';
import { ButtonSecondary } from '../../shared/variants/Button.secondary';

interface CheckoutDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (orderId: string) => void;
}

export const CheckoutDrawer: React.FC<CheckoutDrawerProps> = ({ isOpen, onClose, onSuccess }) => {
    const { items, getCartTotal, clearCart, updateQuantity, removeItem } = useCart();
    const { initiatePayment, isProcessing, error } = usePaymentMock();

    // Form state
    const [selectedAddress, setSelectedAddress] = useState('home');
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [customAddress, setCustomAddress] = useState('123 Main St, Nairobi');
    const [deliveryOption, setDeliveryOption] = useState<'asap' | 'scheduled'>('asap');
    const [scheduledDate, setScheduledDate] = useState('');
    const [scheduledTime, setScheduledTime] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoDiscount, setPromoDiscount] = useState(0);
    const [tip, setTip] = useState(0);
    const [tipType, setTipType] = useState<'none' | 'percentage' | 'custom'>('none');
    const [customTip, setCustomTip] = useState('');
    const [specialInstructions, setSpecialInstructions] = useState('');

    // Saved addresses
    const savedAddresses = [
        { id: 'home', label: 'Home', address: '123 Main St, Nairobi', isDefault: true },
        { id: 'work', label: 'Work', address: '456 Office Plaza, Westlands', isDefault: false },
    ];

    // Pricing calculations
    const subtotal = getCartTotal();
    const deliveryFee = subtotal >= 1000 ? 0 : 150;
    const discount = promoApplied ? promoDiscount : 0;
    const calculatedTip = tipType === 'percentage' ? (subtotal * tip) / 100 : tip;
    const tax = Math.round(subtotal * 0.16); // 16% VAT
    const total = subtotal + deliveryFee - discount + calculatedTip + tax;

    // Apply promo code
    const handleApplyPromo = () => {
        if (promoCode.toUpperCase() === 'WELCOME50') {
            setPromoApplied(true);
            setPromoDiscount(Math.round(subtotal * 0.5));
        } else if (promoCode.toUpperCase() === 'SAVE20') {
            setPromoApplied(true);
            setPromoDiscount(Math.round(subtotal * 0.2));
        } else {
            alert('Invalid promo code');
        }
    };

    // Handle tip selection
    const handleTipSelect = (type: 'none' | 'percentage' | 'custom', value: number) => {
        setTipType(type);
        setTip(value);
    };

    // Place order
    const handlePlaceOrder = async () => {
        // Validation
        if (!selectedAddress && !customAddress) {
            alert('Please select or enter a delivery address');
            return;
        }

        if (deliveryOption === 'scheduled' && (!scheduledDate || !scheduledTime)) {
            alert('Please select delivery date and time');
            return;
        }

        if (paymentMethod === 'MPESA' && !phoneNumber) {
            alert('Please enter your M-Pesa phone number');
            return;
        }

        if (total < 200) {
            alert('Minimum order value is KES 200');
            return;
        }

        // Process payment
        const result = await initiatePayment(paymentMethod, total, phoneNumber);

        if (result.success && result.transactionId) {
            clearCart();
            onSuccess(result.transactionId);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] bg-white shadow-2xl z-50 flex flex-col animate-slide-in-right">
                {/* Header - Sticky */}
                <div className="bg-gradient-to-r from-munchezz-blue to-blue-600 text-white p-6 flex justify-between items-center shadow-lg">
                    <h2 className="text-2xl font-bold">Checkout</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-all duration-300 hover:rotate-90"
                        aria-label="Close checkout"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* 1. Order Summary */}
                    <section className="bg-gradient-to-br from-blue-50 to-white p-5 rounded-2xl border border-blue-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-munchezz-blue/10 rounded-lg flex items-center justify-center">
                                <Check size={16} className="text-munchezz-blue" />
                            </div>
                            Order Summary ({items.length} items)
                        </h3>
                        <div className="space-y-3">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3 py-3 border-b border-blue-100 last:border-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 object-cover rounded-lg"
                                    />
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm text-munchezz-dark">{item.name}</p>
                                        <p className="text-xs text-munchezz-midgray">KES {item.price} each</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="w-6 h-6 bg-munchezz-blue text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors font-bold"
                                            >
                                                −
                                            </button>
                                            <span className="text-sm font-bold text-munchezz-dark w-8 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="w-6 h-6 bg-munchezz-blue text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors font-bold"
                                            >
                                                +
                                            </button>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="ml-auto text-munchezz-red hover:text-red-700 text-xs font-semibold"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                    <p className="font-bold text-munchezz-blue text-sm">
                                        KES {item.price * item.quantity}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. Delivery Address */}
                    <section className="bg-gradient-to-br from-green-50 to-white p-5 rounded-2xl border border-green-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-lg text-munchezz-dark flex items-center gap-2">
                                <div className="w-8 h-8 bg-munchezz-green/10 rounded-lg flex items-center justify-center">
                                    <MapPin size={16} className="text-munchezz-green" />
                                </div>
                                Delivery Address
                            </h3>
                            <button
                                onClick={() => setIsEditingAddress(!isEditingAddress)}
                                className="text-munchezz-blue hover:text-blue-700 text-sm font-semibold"
                            >
                                {isEditingAddress ? 'Cancel' : 'Edit'}
                            </button>
                        </div>

                        {isEditingAddress ? (
                            <input
                                type="text"
                                value={customAddress}
                                onChange={(e) => setCustomAddress(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-munchezz-green/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-green/50 focus:border-munchezz-green transition-all text-munchezz-dark font-medium"
                                placeholder="Enter delivery address"
                            />
                        ) : (
                            <div className="space-y-2">
                                {savedAddresses.map((addr) => (
                                    <button
                                        key={addr.id}
                                        onClick={() => setSelectedAddress(addr.id)}
                                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${selectedAddress === addr.id
                                            ? 'border-munchezz-green bg-green-50 shadow-md'
                                            : 'border-green-100 bg-white hover:border-green-300 hover:bg-green-50/50'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-munchezz-dark">{addr.label}</p>
                                                <p className="text-sm text-munchezz-midgray">{addr.address}</p>
                                            </div>
                                            {selectedAddress === addr.id && (
                                                <div className="w-6 h-6 bg-munchezz-green rounded-full flex items-center justify-center">
                                                    <Check size={14} className="text-white" />
                                                </div>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* 3. Delivery Options */}
                    <section className="bg-gradient-to-br from-orange-50 to-white p-5 rounded-2xl border border-orange-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
                                <Clock size={16} className="text-orange-500" />
                            </div>
                            Delivery Time
                        </h3>
                        <div className="space-y-3">
                            <button
                                onClick={() => setDeliveryOption('asap')}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${deliveryOption === 'asap'
                                    ? 'border-orange-500 bg-orange-50 shadow-md'
                                    : 'border-orange-100 bg-white hover:border-orange-300'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-munchezz-dark">ASAP</p>
                                        <p className="text-sm text-munchezz-midgray">Deliver as soon as possible</p>
                                    </div>
                                    {deliveryOption === 'asap' && (
                                        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                                            <Check size={14} className="text-white" />
                                        </div>
                                    )}
                                </div>
                            </button>

                            <button
                                onClick={() => setDeliveryOption('scheduled')}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${deliveryOption === 'scheduled'
                                    ? 'border-orange-500 bg-orange-50 shadow-md'
                                    : 'border-orange-100 bg-white hover:border-orange-300'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-munchezz-dark">Schedule for Later</p>
                                        <p className="text-sm text-munchezz-midgray">Choose date and time</p>
                                    </div>
                                    {deliveryOption === 'scheduled' && (
                                        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                                            <Check size={14} className="text-white" />
                                        </div>
                                    )}
                                </div>
                            </button>

                            {deliveryOption === 'scheduled' && (
                                <div className="grid grid-cols-2 gap-3 mt-3">
                                    <input
                                        type="date"
                                        value={scheduledDate}
                                        onChange={(e) => setScheduledDate(e.target.value)}
                                        className="px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-munchezz-dark font-medium"
                                    />
                                    <input
                                        type="time"
                                        value={scheduledTime}
                                        onChange={(e) => setScheduledTime(e.target.value)}
                                        className="px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-munchezz-dark font-medium"
                                    />
                                </div>
                            )}
                        </div>
                    </section>

                    {/* 4. Payment Method */}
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
                                    className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${paymentMethod === method
                                        ? 'border-purple-500 bg-purple-50 shadow-lg'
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

                            {paymentMethod === 'MPESA' && (
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    placeholder="Enter M-Pesa number (e.g., 0712345678)"
                                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-munchezz-dark font-medium"
                                />
                            )}
                        </div>
                    </section>

                    {/* 5. Promo Code */}
                    <section className="bg-gradient-to-br from-pink-50 to-white p-5 rounded-2xl border border-pink-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-pink-500/10 rounded-lg flex items-center justify-center">
                                <Tag size={16} className="text-pink-500" />
                            </div>
                            Promo Code
                        </h3>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={promoCode}
                                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                placeholder="Enter promo code"
                                disabled={promoApplied}
                                className="flex-1 px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all disabled:bg-gray-100 disabled:cursor-not-allowed text-munchezz-dark font-medium"
                            />
                            <ButtonPrimary
                                onClick={handleApplyPromo}
                                disabled={promoApplied || !promoCode}
                                variant="green"
                                className="px-6"
                            >
                                {promoApplied ? 'Applied' : 'Apply'}
                            </ButtonPrimary>
                        </div>
                        {promoApplied && (
                            <p className="text-sm text-munchezz-green font-semibold mt-2">
                                ✓ Promo code applied! You saved KES {promoDiscount}
                            </p>
                        )}
                    </section>

                    {/* 6. Tip */}
                    <section className="bg-gradient-to-br from-yellow-50 to-white p-5 rounded-2xl border border-yellow-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark flex items-center gap-2">
                            <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                                <Heart size={16} className="text-yellow-500" />
                            </div>
                            Add a Tip (Optional)
                        </h3>
                        <div className="grid grid-cols-4 gap-2 mb-3">
                            {[
                                { label: 'No Tip', type: 'none' as const, value: 0 },
                                { label: '10%', type: 'percentage' as const, value: 10 },
                                { label: '15%', type: 'percentage' as const, value: 15 },
                                { label: '20%', type: 'percentage' as const, value: 20 },
                            ].map((option) => (
                                <button
                                    key={option.label}
                                    onClick={() => handleTipSelect(option.type, option.value)}
                                    className={`px-3 py-2.5 rounded-xl font-semibold text-sm transition-all ${tipType === option.type && tip === option.value
                                        ? 'bg-yellow-500 text-white shadow-lg'
                                        : 'bg-white text-munchezz-dark border-2 border-yellow-100 hover:border-yellow-300 hover:bg-yellow-50'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number"
                            value={customTip}
                            onChange={(e) => {
                                setCustomTip(e.target.value);
                                handleTipSelect('custom', parseInt(e.target.value) || 0);
                            }}
                            placeholder="Custom tip amount (KES)"
                            className="w-full px-4 py-3 border-2 border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500 transition-all text-munchezz-dark font-medium"
                        />
                    </section>

                    {/* 7. Special Instructions */}
                    <section>
                        <label className="block font-bold text-sm mb-2 text-munchezz-dark">
                            Special Instructions (Optional)
                        </label>
                        <textarea
                            value={specialInstructions}
                            onChange={(e) => setSpecialInstructions(e.target.value)}
                            placeholder="Add delivery notes, allergies, etc..."
                            className="w-full px-4 py-3 border-2 border-munchezz-lightgray rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-blue/30 focus:border-munchezz-blue transition-all resize-none text-munchezz-dark"
                            rows={3}
                        />
                    </section>

                    {/* 8. Price Summary */}
                    <section className="bg-gradient-to-br from-munchezz-offwhite to-white p-5 rounded-2xl border-2 border-munchezz-blue/20 shadow-lg sticky bottom-0">
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-munchezz-dark">
                                <span>Subtotal</span>
                                <span className="font-semibold">KES {subtotal}</span>
                            </div>
                            <div className="flex justify-between text-munchezz-dark">
                                <span>Delivery Fee</span>
                                <span className="font-semibold">{deliveryFee === 0 ? 'FREE' : `KES ${deliveryFee}`}</span>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-munchezz-green">
                                    <span>Discount</span>
                                    <span className="font-semibold">-KES {discount}</span>
                                </div>
                            )}
                            {calculatedTip > 0 && (
                                <div className="flex justify-between text-munchezz-dark">
                                    <span>Tip</span>
                                    <span className="font-semibold">KES {Math.round(calculatedTip)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-munchezz-dark">
                                <span>Tax (16%)</span>
                                <span className="font-semibold">KES {tax}</span>
                            </div>
                            <div className="border-t-2 border-dashed border-munchezz-lightgray pt-2 mt-2"></div>
                            <div className="flex justify-between text-2xl font-bold text-munchezz-dark">
                                <span>Total</span>
                                <span className="text-munchezz-blue">KES {total}</span>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-700 text-sm font-semibold">
                                {error}
                            </div>
                        )}

                        <ButtonPrimary
                            onClick={handlePlaceOrder}
                            isLoading={isProcessing}
                            variant="blue"
                            size="lg"
                            fullWidth
                        >
                            {isProcessing ? 'Processing...' : `Place Order • KES ${total}`}
                        </ButtonPrimary>

                        <p className="text-xs text-munchezz-midgray text-center mt-3">
                            By placing this order, you agree to our Terms & Conditions
                        </p>
                    </section>
                </div>
            </div>
        </>
    );
};
