import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../lib/shopApi';

interface CartItem extends Product {
    quantity: number;
    storeId: string;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    addItem: (product: Product, storeId: string) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, delta: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    getCartTotal: () => number;
    getStoreId: () => string | null;
}

export const useCart = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (product: Product, storeId: string) => {
                const currentItems = get().items;
                const currentStoreId = get().getStoreId();

                // If adding from a different store, confirm clear (simplified: just clear for now or handle in UI)
                if (currentStoreId && currentStoreId !== storeId) {
                    if (!window.confirm("Start a new basket? Adding items from a new store will clear your current cart.")) {
                        return;
                    }
                    set({ items: [] });
                }

                const existingItem = currentItems.find((item) => item.id === product.id);

                if (existingItem) {
                    set({
                        items: currentItems.map((item) =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        )
                    });
                } else {
                    set({
                        items: [...currentItems, { ...product, quantity: 1, storeId }]
                    });
                }
                set({ isOpen: true });
            },

            removeItem: (productId: string) => {
                set({
                    items: get().items.filter((item) => item.id !== productId)
                });
            },

            updateQuantity: (productId: string, delta: number) => {
                const currentItems = get().items;
                const targetItem = currentItems.find((item) => item.id === productId);

                if (!targetItem) return;

                const newQuantity = targetItem.quantity + delta;

                if (newQuantity <= 0) {
                    get().removeItem(productId);
                } else {
                    set({
                        items: currentItems.map((item) =>
                            item.id === productId
                                ? { ...item, quantity: newQuantity }
                                : item
                        )
                    });
                }
            },

            clearCart: () => set({ items: [] }),

            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

            getCartTotal: () => {
                return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
            },

            getStoreId: () => {
                const items = get().items;
                return items.length > 0 ? items[0].storeId : null;
            }
        }),
        {
            name: 'munchezz-cart-storage',
        }
    )
);
