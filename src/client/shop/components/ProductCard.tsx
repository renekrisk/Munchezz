import React from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../lib/shopApi';
import { useCart } from '../hooks/useCart';
import { Button } from '../../../shared/Button';

interface ProductCardProps {
    product: Product;
    storeId: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, storeId }) => {
    const addItem = useCart(state => state.addItem);

    return (
        <div className="flex gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="font-bold text-slate-900 mb-1 group-hover:text-yellow-500 transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-2">
                        {product.description}
                    </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-slate-900">
                        KES {product.price.toLocaleString()}
                    </span>
                    <Button
                        size="sm"
                        className="rounded-full w-8 h-8 p-0 flex items-center justify-center bg-green-100 text-green-700 hover:bg-green-200 hover:text-green-800 border-none"
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product, storeId);
                        }}
                    >
                        <Plus size={18} />
                    </Button>
                </div>
            </div>

            {/* Image */}
            <div className="w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
            </div>
        </div>
    );
};
