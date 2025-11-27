import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Info, MapPin } from 'lucide-react';
import { shopApi } from '../lib/shopApi';
import type { Store } from '../lib/shopApi';
import { ProductCardMinimal } from '../../components/ProductCardMinimal';
import { CartDrawerPremium } from '../../components/CartDrawerPremium';
import { CheckoutModal } from '../../components/CheckoutModal';
import { OrderTracker } from '../../components/OrderTracker';
import { HeaderShop } from '../../components/HeaderShop';

export const StorePage: React.FC = () => {
    const { storeId } = useParams<{ storeId: string }>();
    const [store, setStore] = useState<Store | undefined>();
    const [loading, setLoading] = useState(true);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

    useEffect(() => {
        const fetchStore = async () => {
            if (storeId) {
                const data = await shopApi.getStoreById(storeId);
                setStore(data);
            }
            setLoading(false);
        };
        fetchStore();
    }, [storeId]);

    if (loading) {
        return <div className="min-h-screen bg-white animate-pulse" />;
    }

    if (!store) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-munchezz-offwhite">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-munchezz-dark mb-2">Store not found</h2>
                    <Link to="/dashboard" className="text-munchezz-blue hover:underline font-medium">
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    // Group products by category
    const productsByCategory = store.products.reduce((acc, product) => {
        const cat = product.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {} as Record<string, typeof store.products>);

    return (
        <div className="min-h-screen bg-white pb-20">
            <HeaderShop />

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

            {/* Store Hero */}
            <div className="relative h-[250px] md:h-[350px]">
                <img
                    src={store.image}
                    alt={store.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 max-w-7xl mx-auto">
                    <Link to="/dashboard" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
                        <ArrowLeft size={20} className="mr-2" />
                        Back to stores
                    </Link>

                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{store.name}</h1>

                    <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm md:text-base">
                        <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg">
                            <Star size={16} className="fill-yellow-400 text-yellow-400" />
                            <span className="font-bold">{store.rating}</span>
                            <span className="opacity-75">(500+)</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock size={16} />
                            <span>{store.deliveryTime}</span>
                        </div>
                        {store.distance && (
                            <div className="flex items-center gap-1">
                                <MapPin size={16} />
                                <span>{store.distance}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-1">
                            <Info size={16} />
                            <span>Delivery: KES {store.deliveryFee}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                    {/* Sidebar Navigation (Desktop) */}
                    <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 h-fit">
                        <h3 className="font-bold text-lg mb-4 text-munchezz-dark">Menu</h3>
                        <nav className="space-y-1">
                            {Object.keys(productsByCategory).map(category => (
                                <a
                                    key={category}
                                    href={`#cat-${category}`}
                                    className="block px-4 py-2 text-munchezz-midgray hover:text-munchezz-blue hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    {category}
                                </a>
                            ))}
                        </nav>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1 space-y-8 sm:space-y-10">
                        {Object.entries(productsByCategory).map(([category, products]) => (
                            <section key={category} id={`cat-${category}`} className="scroll-mt-24">
                                <h2 className="text-xl sm:text-2xl font-bold text-munchezz-dark mb-4 sm:mb-6 flex items-center gap-3">
                                    {category}
                                    <span className="text-sm font-normal text-munchezz-midgray bg-munchezz-offwhite px-2 py-1 rounded-full">
                                        {products.length}
                                    </span>
                                </h2>
                                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                                    {products.map(product => (
                                        <ProductCardMinimal
                                            key={product.id}
                                            product={product}
                                            storeId={store.id}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};
