// Product Variant Types
export interface VariantOption {
    name: string;
    value: string;
}

export interface VariantGroup {
    name: string; // e.g., "Size", "Pack", "Flavor"
    options: VariantOption[];
}

export interface ProductSKU {
    sku: string;
    optionIndexes: number[]; // Maps to variant group option indexes
    price: number;
    stock: number;
    barcode?: string;
    images?: string[]; // SKU-specific images (optional)
}

export interface ProductVariants {
    groups: VariantGroup[];
    skus: ProductSKU[];
}

// Product Badge Types
export type ProductBadge = 'new' | 'promo' | 'low-stock' | 'bestseller' | 'organic';

// Product Interface
export interface Product {
    id: string;
    name: string;
    slug: string;
    description?: string;
    images: string[]; // Ordered array of image URLs
    basePrice: number; // Fallback price if no variants

    // Variant support
    hasVariants: boolean;
    variants?: ProductVariants;

    // Pricing details
    pricePerUnit?: number;
    unitLabel?: string; // "ml", "g", "pack", "kg"

    // Categorization
    category: string;
    tags?: string[];

    // Display
    badges?: ProductBadge[];
    rating?: number;
    reviewCount?: number;

    // Inventory
    inStock: boolean;
    lowStockThreshold?: number;
}

// Cart Item Interface
export interface CartItem {
    id: string; // Unique cart item ID
    product: Product;
    selectedSKU?: ProductSKU;
    quantity: number;
    storeId: string;
    notes?: string; // Customer notes (e.g., "no onions")
    addedAt: Date;
}

// Address Interface
export interface Address {
    id: string;
    label: string; // "Home", "Work", etc.
    street: string;
    apartment?: string;
    city: string;
    postalCode?: string;
    country: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
    instructions?: string; // Delivery instructions
    isDefault: boolean;
}

// Order Interface
export interface Order {
    id: string;
    orderNumber: string; // Human-readable order number
    items: CartItem[];

    // Customer info
    customer: {
        id: string;
        name: string;
        phone: string;
        email?: string;
    };

    // Delivery details
    delivery: {
        address: Address;
        scheduledFor?: Date; // null = ASAP
        instructions?: string;
        estimatedDelivery?: Date;
    };

    // Payment details
    payment: {
        method: 'COD' | 'MPESA' | 'CARD';
        status: 'pending' | 'completed' | 'failed' | 'refunded';
        transactionId?: string;
        phoneNumber?: string; // For M-Pesa
    };

    // Pricing breakdown
    pricing: {
        subtotal: number;
        deliveryFee: number;
        discount: number;
        tip: number;
        tax: number;
        total: number;
    };

    // Promo
    promoCode?: string;
    promoDiscount?: number;

    // Status tracking
    status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
    statusHistory: {
        status: Order['status'];
        timestamp: Date;
        note?: string;
    }[];

    // Timestamps
    createdAt: Date;
    updatedAt: Date;

    // Store info
    storeId: string;
    storeName: string;
}

// Promo Code Interface
export interface PromoCode {
    code: string;
    type: 'percentage' | 'fixed' | 'free-delivery';
    value: number; // Percentage (0-100) or fixed amount
    minOrderValue?: number;
    maxDiscount?: number;
    validFrom: Date;
    validUntil: Date;
    usageLimit?: number;
    usedCount: number;
    applicableStores?: string[]; // null = all stores
}

// Helper function to get selected SKU
export function getSelectedSKU(
    product: Product,
    optionIndexes: number[]
): ProductSKU | undefined {
    if (!product.hasVariants || !product.variants) {
        return undefined;
    }

    return product.variants.skus.find(sku =>
        sku.optionIndexes.length === optionIndexes.length &&
        sku.optionIndexes.every((index, i) => index === optionIndexes[i])
    );
}

// Helper function to get price for product/SKU
export function getProductPrice(product: Product, sku?: ProductSKU): number {
    if (sku) {
        return sku.price;
    }
    return product.basePrice;
}

// Helper function to get stock for product/SKU
export function getProductStock(product: Product, sku?: ProductSKU): number {
    if (sku) {
        return sku.stock;
    }
    // For non-variant products, assume in stock if inStock is true
    return product.inStock ? 999 : 0;
}

// Helper function to check if product is low stock
export function isLowStock(product: Product, sku?: ProductSKU): boolean {
    const stock = getProductStock(product, sku);
    const threshold = product.lowStockThreshold || 10;
    return stock > 0 && stock <= threshold;
}
