import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from '../../../shared/Button';

export const CartDrawer: React.FC = () => {
    const { items, isOpen, toggleCart, updateQuantity, removeItem, getCartTotal, clearCart } = useCart();
    const total = getCartTotal();

    if (!isOpen) return null;

    const handleCheckout = () => {
        // Mock checkout
        alert('Proceeding to checkout...');
        toggleCart();
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={toggleCart}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-yellow-50 rounded-lg">
                            <ShoppingBag className="text-yellow-600" size={20} />
                        </div>
                        <h2 className="font-bold text-lg text-slate-900">Your Order</h2>
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">
                            {items.length} items
                        </span>
                    </div>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                                <ShoppingBag size={40} className="opacity-20" />
                            </div>
                            <p className="font-medium">Your cart is empty</p>
                            <Button variant="outline" onClick={toggleCart}>
                                Start Shopping
                            </Button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-3">
                                <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-medium text-slate-900 line-clamp-1">{item.name}</h4>
                                        <span className="font-bold text-slate-900 text-sm">
                                            KES {(item.price * item.quantity).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mb-2">KES {item.price.toLocaleString()} each</p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-slate-600 hover:text-red-500 disabled:opacity-50"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-slate-600 hover:text-green-500"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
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
                    <div className="p-4 border-t border-slate-100 bg-slate-50">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-slate-600">Subtotal</span>
                            <span className="text-xl font-bold text-slate-900">
                                KES {total.toLocaleString()}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" onClick={clearCart} className="w-full border-red-200 text-red-600 hover:bg-red-50">
                                Clear Cart
                            </Button>
                            <Button onClick={handleCheckout} className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200">
                                Checkout
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
