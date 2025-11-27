import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ShopHome } from '../src/client/shop/pages/ShopHome';
import { useCart } from '../src/client/shop/hooks/useCart';
import { BrowserRouter } from 'react-router-dom';
import React from 'react';

// Mock the shopApi
vi.mock('../src/client/shop/lib/shopApi', () => ({
    shopApi: {
        getHeroBanners: vi.fn().mockResolvedValue([
            { id: '1', title: 'Test Banner', image: 'test.jpg', bgColor: '#000', btnText: 'Shop', btnColor: '#fff', textColor: '#fff' }
        ]),
        getCategories: vi.fn().mockResolvedValue([
            { id: '1', name: 'Test Category', image: 'cat.jpg' }
        ]),
        getStores: vi.fn().mockResolvedValue([
            { id: '1', name: 'Test Store', rating: 4.5, deliveryTime: '20m', deliveryFee: 100, image: 'store.jpg', tags: ['Food'], products: [] }
        ])
    }
}));

// Mock CartDrawerPremium to avoid portal issues in tests if any
vi.mock('../src/client/components/CartDrawerPremium', () => ({
    CartDrawerPremium: () => <div data-testid="cart-drawer">Cart Drawer</div>
}));

describe('Client Shopfront Premium', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        useCart.getState().clearCart();
    });

    it('renders ShopHome and fetches data', async () => {
        render(
            <BrowserRouter>
                <ShopHome />
            </BrowserRouter>
        );

        // Wait for loading to finish and content to appear
        await waitFor(() => {
            expect(screen.getByPlaceholderText(/Search for food/i)).toBeInTheDocument();
            expect(screen.getByText('Test Category')).toBeInTheDocument();
            expect(screen.getByText('Test Store')).toBeInTheDocument();
        });
    });

    it('cart state updates when adding items', () => {
        // Initial state
        expect(useCart.getState().items).toHaveLength(0);

        // Add item
        const product = { id: 'p1', name: 'Burger', price: 100, description: 'Yum', image: 'img.jpg', category: 'Food' };
        useCart.getState().addItem(product, 'store1');

        expect(useCart.getState().items).toHaveLength(1);
        expect(useCart.getState().items[0].quantity).toBe(1);

        // Add same item again
        useCart.getState().addItem(product, 'store1');
        expect(useCart.getState().items[0].quantity).toBe(2);
    });
});
