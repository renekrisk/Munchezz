// Type definitions and mock data for Munchezz client app

export type CategoryId = 'restaurants' | 'supermarkets' | 'pharmacies';

export interface Category {
    id: CategoryId;
    name: string;
    description: string;
    icon?: string;
}

export interface Store {
    id: string;
    categoryId: CategoryId;
    name: string;
    description: string;
    rating: number;
    deliveryTime: string;
    deliveryFeeKes: number;
    minOrderKes: number;
    imageUrl: string;
    location: string;
    tags: string[];
    isFeatured?: boolean;
}

export interface Product {
    id: string;
    storeId: string;
    name: string;
    description: string;
    priceKes: number;
    imageUrl: string;
    isPopular?: boolean;
    hasDeal?: boolean;
    badgeText?: string;
}

export interface CartItem {
    productId: string;
    storeId: string;
    name: string;
    priceKes: number;
    quantity: number;
    imageUrl?: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'on_the_way' | 'delivered' | 'cancelled';

export interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    priceKes: number;
}

export interface Order {
    id: string;
    storeId: string;
    storeName: string;
    createdAt: string;
    eta: string;
    status: OrderStatus;
    items: OrderItem[];
    subtotalKes: number;
    deliveryFeeKes: number;
    totalKes: number;
    deliveryAddressLabel: string;
}

export interface Address {
    id: string;
    label: string;
    details: string;
    isDefault?: boolean;
}

export type PaymentMethodType = 'card' | 'mpesa' | 'cash_on_delivery';

export interface PaymentMethod {
    id: string;
    type: PaymentMethodType;
    label: string;
    isDefault?: boolean;
}

export interface UserProfile {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    avatarUrl?: string;
}

export interface Preferences {
    theme: 'light' | 'dark';
    notifications: {
        orderUpdates: boolean;
        promotions: boolean;
    };
    language: 'en' | 'sw';
}

// Mock Data

export const categories: Category[] = [
    {
        id: 'restaurants',
        name: 'Restaurants',
        description: 'Order from your favorite local restaurants',
        icon: '🍔'
    },
    {
        id: 'supermarkets',
        name: 'Supermarkets',
        description: 'Fresh groceries delivered to your door',
        icon: '🛒'
    },
    {
        id: 'pharmacies',
        name: 'Pharmacies',
        description: 'Get your medicines and health products',
        icon: '💊'
    }
];

export const stores: Store[] = [
    // Restaurants
    {
        id: 'rest-1',
        categoryId: 'restaurants',
        name: 'Burger Palace',
        description: 'Best burgers in town with fresh ingredients and secret sauces',
        rating: 4.5,
        deliveryTime: '20–30 min',
        deliveryFeeKes: 100,
        minOrderKes: 500,
        imageUrl: '/src/assets/restaurant-card.png',
        location: 'Westlands, Nairobi',
        tags: ['Burgers', 'Fast Food', 'American'],
        isFeatured: true
    },
    {
        id: 'rest-2',
        categoryId: 'restaurants',
        name: 'Nyama Choma Hub',
        description: 'Authentic Kenyan grilled meat and traditional dishes',
        rating: 4.8,
        deliveryTime: '25–35 min',
        deliveryFeeKes: 120,
        minOrderKes: 600,
        imageUrl: '/src/assets/restaurant-card.png',
        location: 'Kilimani, Nairobi',
        tags: ['Kenyan', 'Grill', 'Traditional'],
        isFeatured: true
    },
    {
        id: 'rest-3',
        categoryId: 'restaurants',
        name: 'Pizza Heaven',
        description: 'Authentic Italian pizzas baked to perfection in wood-fired ovens',
        rating: 4.7,
        deliveryTime: '30–40 min',
        deliveryFeeKes: 150,
        minOrderKes: 800,
        imageUrl: '/src/assets/restaurant-card.png',
        location: 'Parklands, Nairobi',
        tags: ['Pizza', 'Italian', 'Pasta']
    },
    {
        id: 'rest-4',
        categoryId: 'restaurants',
        name: 'Swahili Bites',
        description: 'Coastal cuisine with fresh seafood and traditional Swahili flavors',
        rating: 4.6,
        deliveryTime: '35–45 min',
        deliveryFeeKes: 130,
        minOrderKes: 700,
        imageUrl: '/src/assets/restaurant-card.png',
        location: 'CBD, Nairobi',
        tags: ['Swahili', 'Seafood', 'Coastal']
    },

    // Supermarkets
    {
        id: 'super-1',
        categoryId: 'supermarkets',
        name: 'Fresh Mart',
        description: 'Your one-stop shop for fresh groceries and daily essentials',
        rating: 4.6,
        deliveryTime: '40–50 min',
        deliveryFeeKes: 80,
        minOrderKes: 500,
        imageUrl: '/src/assets/supermarket-card.png',
        location: 'Ngong Road, Nairobi',
        tags: ['Groceries', 'Fresh Produce', 'Dairy'],
        isFeatured: true
    },
    {
        id: 'super-2',
        categoryId: 'supermarkets',
        name: 'Quick Shop Express',
        description: 'Fast delivery of daily essentials and household items',
        rating: 4.4,
        deliveryTime: '35–45 min',
        deliveryFeeKes: 60,
        minOrderKes: 300,
        imageUrl: '/src/assets/supermarket-card.png',
        location: 'Thika Road, Nairobi',
        tags: ['Convenience', 'Household', 'Snacks']
    },
    {
        id: 'super-3',
        categoryId: 'supermarkets',
        name: 'Organic Market',
        description: 'Premium organic and healthy products for conscious shoppers',
        rating: 4.9,
        deliveryTime: '45–60 min',
        deliveryFeeKes: 100,
        minOrderKes: 800,
        imageUrl: '/src/assets/supermarket-card.png',
        location: 'Karen, Nairobi',
        tags: ['Organic', 'Healthy', 'Premium']
    },
    {
        id: 'super-4',
        categoryId: 'supermarkets',
        name: 'Mama Mboga Fresh',
        description: 'Fresh vegetables and fruits directly from local farmers',
        rating: 4.5,
        deliveryTime: '30–40 min',
        deliveryFeeKes: 50,
        minOrderKes: 200,
        imageUrl: '/src/assets/supermarket-card.png',
        location: 'Eastleigh, Nairobi',
        tags: ['Vegetables', 'Fruits', 'Local']
    },

    // Pharmacies
    {
        id: 'pharm-1',
        categoryId: 'pharmacies',
        name: 'HealthPlus Pharmacy',
        description: 'Trusted pharmacy with licensed pharmacists and quality medicines',
        rating: 4.8,
        deliveryTime: '20–30 min',
        deliveryFeeKes: 50,
        minOrderKes: 200,
        imageUrl: '/src/assets/pharmacy-card.png',
        location: 'Westlands, Nairobi',
        tags: ['Prescription', 'OTC', 'Health'],
        isFeatured: true
    },
    {
        id: 'pharm-2',
        categoryId: 'pharmacies',
        name: 'MediCare Express',
        description: 'Fast prescription and OTC medicine delivery with expert advice',
        rating: 4.7,
        deliveryTime: '15–25 min',
        deliveryFeeKes: 40,
        minOrderKes: 150,
        imageUrl: '/src/assets/pharmacy-card.png',
        location: 'Kilimani, Nairobi',
        tags: ['Fast Delivery', 'Prescription', 'Consultation']
    },
    {
        id: 'pharm-3',
        categoryId: 'pharmacies',
        name: 'Wellness Pharmacy',
        description: 'Complete healthcare and wellness products for your family',
        rating: 4.6,
        deliveryTime: '25–35 min',
        deliveryFeeKes: 60,
        minOrderKes: 250,
        imageUrl: '/src/assets/pharmacy-card.png',
        location: 'Parklands, Nairobi',
        tags: ['Wellness', 'Vitamins', 'Baby Care']
    },
    {
        id: 'pharm-4',
        categoryId: 'pharmacies',
        name: 'City Chemist',
        description: '24/7 pharmacy service with emergency medicine delivery',
        rating: 4.9,
        deliveryTime: '10–20 min',
        deliveryFeeKes: 80,
        minOrderKes: 100,
        imageUrl: '/src/assets/pharmacy-card.png',
        location: 'CBD, Nairobi',
        tags: ['24/7', 'Emergency', 'Prescription']
    }
];

export const products: Product[] = [
    // Burger Palace
    {
        id: 'prod-1',
        storeId: 'rest-1',
        name: 'Classic Beef Burger',
        description: 'Juicy beef patty with lettuce, tomato, onions, and our secret sauce',
        priceKes: 650,
        imageUrl: '/src/assets/restaurant-card.png',
        isPopular: true,
        badgeText: 'Best Seller'
    },
    {
        id: 'prod-2',
        storeId: 'rest-1',
        name: 'Chicken Burger',
        description: 'Crispy chicken breast with mayo, pickles, and fresh vegetables',
        priceKes: 550,
        imageUrl: '/src/assets/restaurant-card.png',
        hasDeal: true
    },
    {
        id: 'prod-3',
        storeId: 'rest-1',
        name: 'Veggie Burger',
        description: 'Plant-based patty with fresh vegetables and special sauce',
        priceKes: 500,
        imageUrl: '/src/assets/restaurant-card.png'
    },
    {
        id: 'prod-4',
        storeId: 'rest-1',
        name: 'French Fries',
        description: 'Crispy golden fries with seasoning',
        priceKes: 200,
        imageUrl: '/src/assets/restaurant-card.png',
        isPopular: true
    },
    {
        id: 'prod-5',
        storeId: 'rest-1',
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        priceKes: 250,
        imageUrl: '/src/assets/restaurant-card.png'
    },

    // Nyama Choma Hub
    {
        id: 'prod-6',
        storeId: 'rest-2',
        name: 'Goat Ribs (Half Kilo)',
        description: 'Tender grilled goat ribs with kachumbari',
        priceKes: 1200,
        imageUrl: '/src/assets/restaurant-card.png',
        isPopular: true,
        badgeText: 'Chef Special'
    },
    {
        id: 'prod-7',
        storeId: 'rest-2',
        name: 'Chicken Kienyeji',
        description: 'Grilled free-range chicken with ugali',
        priceKes: 900,
        imageUrl: '/src/assets/restaurant-card.png',
        isPopular: true
    },
    {
        id: 'prod-8',
        storeId: 'rest-2',
        name: 'Beef Stew',
        description: 'Traditional beef stew with vegetables',
        priceKes: 600,
        imageUrl: '/src/assets/restaurant-card.png'
    },

    // Pizza Heaven
    {
        id: 'prod-9',
        storeId: 'rest-3',
        name: 'Margherita Pizza',
        description: 'Classic tomato, mozzarella, and fresh basil',
        priceKes: 900,
        imageUrl: '/src/assets/restaurant-card.png'
    },
    {
        id: 'prod-10',
        storeId: 'rest-3',
        name: 'Pepperoni Pizza',
        description: 'Loaded with pepperoni and extra cheese',
        priceKes: 1100,
        imageUrl: '/src/assets/restaurant-card.png',
        isPopular: true,
        hasDeal: true,
        badgeText: '-15%'
    },
    {
        id: 'prod-11',
        storeId: 'rest-3',
        name: 'BBQ Chicken Pizza',
        description: 'Grilled chicken with BBQ sauce and onions',
        priceKes: 1050,
        imageUrl: '/src/assets/restaurant-card.png'
    },

    // Fresh Mart
    {
        id: 'prod-12',
        storeId: 'super-1',
        name: 'Fresh Milk (1L)',
        description: 'Farm fresh whole milk',
        priceKes: 120,
        imageUrl: '/src/assets/supermarket-card.png',
        isPopular: true
    },
    {
        id: 'prod-13',
        storeId: 'super-1',
        name: 'Brown Bread',
        description: 'Whole wheat bread loaf',
        priceKes: 80,
        imageUrl: '/src/assets/supermarket-card.png'
    },
    {
        id: 'prod-14',
        storeId: 'super-1',
        name: 'Fresh Eggs (12)',
        description: 'Free-range chicken eggs',
        priceKes: 250,
        imageUrl: '/src/assets/supermarket-card.png',
        hasDeal: true
    },
    {
        id: 'prod-15',
        storeId: 'super-1',
        name: 'Tomatoes (1kg)',
        description: 'Fresh ripe tomatoes',
        priceKes: 100,
        imageUrl: '/src/assets/supermarket-card.png'
    },

    // HealthPlus Pharmacy
    {
        id: 'prod-16',
        storeId: 'pharm-1',
        name: 'Paracetamol 500mg',
        description: 'Pain relief and fever reducer (10 tablets)',
        priceKes: 150,
        imageUrl: '/src/assets/pharmacy-card.png',
        isPopular: true
    },
    {
        id: 'prod-17',
        storeId: 'pharm-1',
        name: 'Vitamin C Tablets',
        description: 'Immune support supplement (30 tablets)',
        priceKes: 450,
        imageUrl: '/src/assets/pharmacy-card.png'
    },
    {
        id: 'prod-18',
        storeId: 'pharm-1',
        name: 'Hand Sanitizer 500ml',
        description: 'Antibacterial hand sanitizer',
        priceKes: 200,
        imageUrl: '/src/assets/pharmacy-card.png',
        hasDeal: true,
        badgeText: '-20%'
    },
    {
        id: 'prod-19',
        storeId: 'pharm-1',
        name: 'Face Masks (50 pack)',
        description: 'Disposable surgical face masks',
        priceKes: 350,
        imageUrl: '/src/assets/pharmacy-card.png'
    },
    {
        id: 'prod-20',
        storeId: 'pharm-1',
        name: 'Multivitamins',
        description: 'Daily multivitamin supplement (30 tablets)',
        priceKes: 600,
        imageUrl: '/src/assets/pharmacy-card.png',
        isPopular: true
    }
];

export const mockOrders: Order[] = [
    {
        id: 'ord-1',
        storeId: 'rest-1',
        storeName: 'Burger Palace',
        createdAt: new Date().toISOString(),
        eta: '20–30 min',
        status: 'on_the_way',
        items: [
            { productId: 'prod-1', name: 'Classic Beef Burger', quantity: 2, priceKes: 650 },
            { productId: 'prod-4', name: 'French Fries', quantity: 1, priceKes: 200 }
        ],
        subtotalKes: 1500,
        deliveryFeeKes: 100,
        totalKes: 1600,
        deliveryAddressLabel: 'Home'
    },
    {
        id: 'ord-2',
        storeId: 'super-1',
        storeName: 'Fresh Mart',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        eta: '40–50 min',
        status: 'delivered',
        items: [
            { productId: 'prod-12', name: 'Fresh Milk (1L)', quantity: 2, priceKes: 120 },
            { productId: 'prod-13', name: 'Brown Bread', quantity: 1, priceKes: 80 },
            { productId: 'prod-14', name: 'Fresh Eggs (12)', quantity: 1, priceKes: 250 }
        ],
        subtotalKes: 570,
        deliveryFeeKes: 80,
        totalKes: 650,
        deliveryAddressLabel: 'Home'
    },
    {
        id: 'ord-3',
        storeId: 'rest-2',
        storeName: 'Nyama Choma Hub',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        eta: '25–35 min',
        status: 'delivered',
        items: [
            { productId: 'prod-6', name: 'Goat Ribs (Half Kilo)', quantity: 1, priceKes: 1200 }
        ],
        subtotalKes: 1200,
        deliveryFeeKes: 120,
        totalKes: 1320,
        deliveryAddressLabel: 'Work'
    },
    {
        id: 'ord-4',
        storeId: 'pharm-1',
        storeName: 'HealthPlus Pharmacy',
        createdAt: new Date(Date.now() - 259200000).toISOString(),
        eta: '20–30 min',
        status: 'delivered',
        items: [
            { productId: 'prod-16', name: 'Paracetamol 500mg', quantity: 2, priceKes: 150 },
            { productId: 'prod-17', name: 'Vitamin C Tablets', quantity: 1, priceKes: 450 }
        ],
        subtotalKes: 750,
        deliveryFeeKes: 50,
        totalKes: 800,
        deliveryAddressLabel: 'Home'
    },
    {
        id: 'ord-5',
        storeId: 'rest-3',
        storeName: 'Pizza Heaven',
        createdAt: new Date(Date.now() - 345600000).toISOString(),
        eta: '30–40 min',
        status: 'cancelled',
        items: [
            { productId: 'prod-10', name: 'Pepperoni Pizza', quantity: 1, priceKes: 1100 }
        ],
        subtotalKes: 1100,
        deliveryFeeKes: 150,
        totalKes: 1250,
        deliveryAddressLabel: 'Campus'
    }
];

export const mockAddresses: Address[] = [
    {
        id: 'addr-1',
        label: 'Home',
        details: 'Thika Road, Exit 7, Roasters Apartments, Apt 12B, Nairobi',
        isDefault: true
    },
    {
        id: 'addr-2',
        label: 'Work',
        details: 'Westlands, Mpaka Road, Delta Towers, 5th Floor, Nairobi',
        isDefault: false
    },
    {
        id: 'addr-3',
        label: 'Campus',
        details: 'University Way, Main Campus, Hostel Block C, Room 204, Nairobi',
        isDefault: false
    }
];

export const mockPaymentMethods: PaymentMethod[] = [
    {
        id: 'pay-1',
        type: 'mpesa',
        label: 'M-Pesa (0712 345 678)',
        isDefault: true
    },
    {
        id: 'pay-2',
        type: 'card',
        label: 'Visa •••• 4242',
        isDefault: false
    },
    {
        id: 'pay-3',
        type: 'cash_on_delivery',
        label: 'Cash on Delivery',
        isDefault: false
    }
];

export const mockUserProfile: UserProfile = {
    id: 'user-1',
    fullName: 'Paul Mwangi',
    email: 'paul.mwangi@example.com',
    phone: '+254 712 345 678',
    avatarUrl: undefined
};

export const mockPreferences: Preferences = {
    theme: 'light',
    notifications: {
        orderUpdates: true,
        promotions: true
    },
    language: 'en'
};

// Helper functions
export const getCategoryById = (id: CategoryId): Category | undefined => {
    return categories.find(cat => cat.id === id);
};

export const getStoresByCategory = (categoryId: CategoryId): Store[] => {
    return stores.filter(store => store.categoryId === categoryId);
};

export const getFeaturedStores = (): Store[] => {
    return stores.filter(store => store.isFeatured);
};

export const getStoreById = (id: string): Store | undefined => {
    return stores.find(store => store.id === id);
};

export const getProductsByStore = (storeId: string): Product[] => {
    return products.filter(product => product.storeId === storeId);
};

export const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
};

export const getPopularProducts = (storeId: string): Product[] => {
    return products.filter(product => product.storeId === storeId && product.isPopular);
};

export const getDealProducts = (storeId: string): Product[] => {
    return products.filter(product => product.storeId === storeId && product.hasDeal);
};
