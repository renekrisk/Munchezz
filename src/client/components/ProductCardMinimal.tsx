import React from 'react';
import { Plus } from 'lucide-react';
import { CardPremium } from '../../shared/variants/Card.premium';
import type { Product } from '../shop/lib/shopApi';
import { useCart } from '../shop/hooks/useCart';

interface ProductCardMinimalProps {
    product: Product;
    storeId: string;
}

export const ProductCardMinimal: React.FC<ProductCardMinimalProps> = ({ product, storeId }) => {
    const { addItem } = useCart();

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product, storeId);
    };

    return (
        <CardPremium className="flex flex-col sm:flex-row h-full group transition-all duration-300 ease-out hover:shadow-xl" hover={true}>
            <div className="relative aspect-square sm:w-32 sm:h-32 overflow-hidden bg-gradient-to-br from-munchezz-lightgray to-munchezz-offwhite flex-shrink-0">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button
                    onClick={handleAdd}
                    className="absolute bottom-2 right-2 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-munchezz-blue hover:bg-munchezz-blue hover:text-white transition-all duration-300 active:scale-90 hover:scale-110 hover:shadow-xl hover:shadow-blue-200"
                    aria-label="Add to cart"
                >
                    <Plus size={18} className="transition-transform duration-300 group-hover:rotate-90" />
                </button>
            </div>

            <div className="p-3 flex-1 flex flex-col bg-gradient-to-b from-white to-munchezz-offwhite/20">
                <div className="flex justify-between items-start gap-2 mb-1">
                    <h4 className="font-semibold text-munchezz-dark line-clamp-2 text-sm group-hover:text-munchezz-blue transition-colors duration-300">
                        {product.name}
                    </h4>
                    <span className="font-bold text-munchezz-blue text-sm whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-lg">
                        KES {product.price}
                    </span>
                </div>
                <p className="text-xs text-munchezz-midgray line-clamp-2 mt-1">
                    {product.description}
                </p>
            </div>
        </CardPremium>
    );
};
