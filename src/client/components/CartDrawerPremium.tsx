import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../shop/hooks/useCart';
import { ButtonPrimary } from '../../shared/variants/Button.primary';

interface CartDrawerPremiumProps {
    onCheckout: () => void;
}

export const CartDrawerPremium: React.FC<CartDrawerPremiumProps> = ({ onCheckout }) => {
    const { items, isOpen, toggleCart, updateQuantity, removeItem, getCartTotal, clearCart } = useCart();
    const total = getCartTotal();
    const deliveryFee = items.length > 0 ? 150 : 0; // Mock delivery fee
    const finalTotal = total + deliveryFee;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end isolate">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-munchezz-dark/60 backdrop-blur-sm transition-opacity"
                onClick={toggleCart}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

                {/* Header */}
                <div className="p-5 border-b border-munchezz-lightgray flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                        <h2 className="font-bold text-xl text-munchezz-dark">Your Order</h2>
                        <span className="bg-munchezz-blue/10 text-munchezz-blue text-xs font-bold px-2.5 py-1 rounded-full">
                            {items.length} items
                        </span>
                    </div>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-munchezz-offwhite rounded-full transition-colors text-munchezz-midgray hover:text-munchezz-dark"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-24 h-24 bg-munchezz-offwhite rounded-full flex items-center justify-center">
                                <ShoppingBag size={48} className="text-munchezz-midgray/50" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-munchezz-dark mb-2">Your cart is empty</h3>
                                <p className="text-munchezz-midgray max-w-[200px] mx-auto">
                                    Looks like you haven't added anything yet.
                                </p>
                            </div>
                            <ButtonPrimary onClick={toggleCart} variant="outline">
                                Start Shopping
                            </ButtonPrimary>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4 group">
                                <div className="w-20 h-20 rounded-xl bg-munchezz-lightgray overflow-hidden flex-shrink-0 border border-munchezz-lightgray">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start gap-2">
                                            <h4 className="font-semibold text-munchezz-dark line-clamp-2 text-sm">
                                                {item.name}
                                            </h4>
                                            <span className="font-bold text-munchezz-dark text-sm whitespace-nowrap">
                                                KES {(item.price * item.quantity).toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-xs text-munchezz-midgray mt-0.5">
                                            KES {item.price.toLocaleString()} each
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-3 bg-munchezz-offwhite rounded-lg p-1 border border-munchezz-lightgray">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm text-munchezz-dark hover:text-munchezz-red disabled:opacity-50 transition-colors"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm text-munchezz-dark hover:text-munchezz-green transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-munchezz-midgray hover:text-munchezz-red transition-colors p-2 hover:bg-red-50 rounded-full"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-5 border-t border-munchezz-lightgray bg-white space-y-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-munchezz-midgray">
                                <span>Subtotal</span>
                                <span>KES {total.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-munchezz-midgray">
                                <span>Delivery Fee</span>
                                <span>KES {deliveryFee.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold text-munchezz-dark pt-2 border-t border-dashed border-munchezz-lightgray">
                                <span>Total</span>
                                <span>KES {finalTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-[auto_1fr] gap-3">
                            <button
                                onClick={clearCart}
                                className="px-4 py-3 rounded-xl border border-munchezz-lightgray text-munchezz-midgray hover:text-munchezz-red hover:bg-red-50 hover:border-red-100 transition-colors"
                            >
                                <Trash2 size={20} />
                            </button>
                            <ButtonPrimary
                                onClick={() => {
                                    toggleCart();
                                    onCheckout();
                                }}
                                className="w-full flex items-center justify-between group"
                                size="lg"
                            >
                                <span>Checkout</span>
                                <div className="flex items-center gap-2 bg-white/20 px-2 py-1 rounded-lg">
                                    <span className="text-sm font-bold">KES {finalTotal.toLocaleString()}</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </ButtonPrimary>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
