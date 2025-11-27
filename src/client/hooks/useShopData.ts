import { useState, useEffect } from 'react';
import { shopApi } from '../shop/lib/shopApi';
import type { Store, Category, HeroBanner } from '../shop/lib/shopApi';

interface ShopData {
    banners: HeroBanner[];
    categories: Category[];
    stores: Store[];
    loading: boolean;
    error: string | null;
}

// Simple in-memory cache
const cache: { [key: string]: any } = {};

export const useShopData = () => {
    const [data, setData] = useState<ShopData>({
        banners: [],
        categories: [],
        stores: [],
        loading: true,
        error: null,
    });

    useEffect(() => {
        const fetchData = async () => {
            // Check cache first
            if (cache['shopData']) {
                setData({ ...cache['shopData'], loading: false, error: null });
                return;
            }

            try {
                const [banners, categories, stores] = await Promise.all([
                    shopApi.getHeroBanners(),
                    shopApi.getCategories(),
                    shopApi.getStores(),
                ]);

                const result = { banners, categories, stores };
                cache['shopData'] = result;
                setData({ ...result, loading: false, error: null });
            } catch (err) {
                console.error("Failed to fetch shop data", err);
                setData(prev => ({ ...prev, loading: false, error: 'Failed to load shop data' }));
            }
        };

        fetchData();
    }, []);

    return data;
};
