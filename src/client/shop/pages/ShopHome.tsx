import React, { useState, useMemo } from 'react';
import { useShopData } from '../../hooks/useShopData';
import { HeaderShop } from '../../components/HeaderShop';
import { HeroClean } from '../../components/HeroClean';
import { CategoryPillMinimal } from '../../components/CategoryPillMinimal';
import { StoreCardPremium } from '../../components/StoreCardPremium';
import { CartDrawerPremium } from '../../components/CartDrawerPremium';
import { CheckoutModal } from '../../components/CheckoutModal';
import { OrderTracker } from '../../components/OrderTracker';
import { Search } from 'lucide-react';

export const ShopHome: React.FC = () => {
    const { banners, categories, stores, loading } = useShopData();
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Filter stores based on search and category
    const filteredStores = useMemo(() => {
        let result = stores;

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(store =>
                store.name.toLowerCase().includes(query) ||
                store.tags.some(tag => tag.toLowerCase().includes(query)) ||
                store.products.some(p => p.name.toLowerCase().includes(query))
            );
        }

        // Filter by category
        if (selectedCategory) {
            const categoryName = categories.find(c => c.id === selectedCategory)?.name.toLowerCase();
            if (categoryName) {
                result = result.filter(s =>
                    s.tags.some(t => t.toLowerCase().includes(categoryName))
                );
            }
        }

        return result;
    }, [stores, searchQuery, selectedCategory, categories]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white pb-20 animate-pulse">
                <div className="h-16 bg-slate-100 border-b border-slate-200" />
                <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
                    <div className="h-[300px] sm:h-[400px] bg-slate-100 rounded-2xl" />
                    <div className="flex gap-4 overflow-hidden">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="w-32 h-10 bg-slate-100 rounded-full flex-shrink-0" />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="h-64 sm:h-80 bg-slate-100 rounded-2xl" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pb-20 font-sans text-munchezz-dark">
            <HeaderShop onSearch={setSearchQuery} />

            <CartDrawerPremium onCheckout={() => setIsCheckoutOpen(true)} />

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                onSuccess={(id) => setActiveOrderId(id)}
            />

            {activeOrderId && (
                <OrderTracker
                    orderId={activeOrderId}
                    onClose={() => setActiveOrderId(null)}
                />
            )}

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 sm:space-y-10">
                {/* Hero Section */}
                <section>
                    <HeroClean banner={banners[0]} />
                </section>

                {/* Mobile Search */}
                <section className="md:hidden">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-munchezz-midgray" size={18} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for food, groceries, meds..."
                            className="w-full pl-10 pr-4 py-2.5 bg-munchezz-offwhite border border-munchezz-lightgray rounded-xl focus:outline-none focus:ring-2 focus:ring-munchezz-blue/20 focus:border-munchezz-blue transition-all"
                        />
                    </div>
                </section>

                {/* Categories */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg sm:text-xl font-bold">Explore Categories</h2>
                    </div>
                    <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                        <CategoryPillMinimal
                            name="All"
                            isActive={!selectedCategory}
                            onClick={() => setSelectedCategory(undefined)}
                        />
                        {categories.map(cat => (
                            <CategoryPillMinimal
                                key={cat.id}
                                name={cat.name}
                                icon={cat.image}
                                isActive={selectedCategory === cat.id}
                                onClick={() => setSelectedCategory(cat.id === selectedCategory ? undefined : cat.id)}
                            />
                        ))}
                    </div>
                </section>

                {/* Stores Grid */}
                <section>
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                        <h2 className="text-xl sm:text-2xl font-bold">
                            {searchQuery ? `Search results for "${searchQuery}"` :
                                selectedCategory
                                    ? `${categories.find(c => c.id === selectedCategory)?.name} Places`
                                    : 'Popular Near You'}
                        </h2>
                        <span className="text-sm text-munchezz-midgray">
                            {filteredStores.length} {filteredStores.length === 1 ? 'store' : 'stores'}
                        </span>
                    </div>

                    {filteredStores.length === 0 ? (
                        <div className="text-center py-16 sm:py-20 bg-munchezz-offwhite rounded-2xl border border-dashed border-munchezz-lightgray">
                            <p className="text-munchezz-midgray font-medium mb-2">
                                {searchQuery ? 'No stores found matching your search.' : 'No stores found in this category.'}
                            </p>
                            <button
                                onClick={() => {
                                    setSelectedCategory(undefined);
                                    setSearchQuery('');
                                }}
                                className="text-munchezz-blue font-bold mt-2 hover:underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                            {filteredStores.map(store => (
                                <StoreCardPremium key={store.id} store={store} />
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};
