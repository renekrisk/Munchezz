
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export interface Store {
    id: string;
    name: string;
    rating: number;
    deliveryTime: string;
    deliveryFee: number;
    image: string;
    tags: string[];
    products: Product[];
    isOpen?: boolean;
    distance?: string;
}

export interface Category {
    id: string;
    name: string;
    image: string;
    bgColor?: string;
}

export interface HeroBanner {
    id: string;
    title: string;
    subtitle?: string;
    image: string;
    bgColor: string;
    btnText: string;
    btnColor: string;
    textColor: string;
}

// Enhanced Mock Data
const HERO_BANNERS: HeroBanner[] = [
    {
        id: '1',
        title: "50% Off First Order",
        subtitle: "Use code: WELCOME50",
        bgColor: "#1E56D8",
        textColor: "#FFFFFF",
        btnText: "Order Now",
        btnColor: "#FFFFFF",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
    },
    {
        id: '2',
        title: "Free Delivery",
        subtitle: "On all orders over KES 1000",
        bgColor: "#10A37F",
        textColor: "#FFFFFF",
        btnText: "View Stores",
        btnColor: "#FFFFFF",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80"
    }
];

const CATEGORIES: Category[] = [
    { id: '1', name: 'Restaurants', image: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png', bgColor: '#FFF3E0' },
    { id: '2', name: 'Supermarkets', image: 'https://cdn-icons-png.flaticon.com/512/1261/1261163.png', bgColor: '#E3F2FD' },
    { id: '3', name: 'Pharmacies', image: 'https://cdn-icons-png.flaticon.com/512/883/883407.png', bgColor: '#F3E5F5' },
    { id: '4', name: 'Bakeries', image: 'https://cdn-icons-png.flaticon.com/512/992/992710.png', bgColor: '#FCE4EC' },
];

const STORES: Store[] = [
    // RESTAURANTS
    {
        id: '1',
        name: 'Burger King',
        rating: 4.5,
        deliveryTime: '20-30 min',
        deliveryFee: 150,
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80',
        tags: ['Restaurants', 'Burgers', 'American', 'Fast Food'],
        isOpen: true,
        distance: '1.2 km',
        products: [
            { id: 'p1', name: 'Whopper Meal', description: 'Flame-grilled beef patty with fries and drink', price: 850, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', category: 'Burgers' },
            { id: 'p2', name: 'Chicken Royale', description: 'Crispy chicken breast with lettuce and mayo', price: 750, image: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=500&q=80', category: 'Burgers' },
            { id: 'p3', name: 'Veggie Burger', description: 'Plant-based patty with fresh vegetables', price: 650, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&q=80', category: 'Burgers' },
            { id: 'p4', name: 'Chicken Wings (6pc)', description: 'Crispy fried chicken wings', price: 450, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80', category: 'Sides' },
            { id: 'p5', name: 'Onion Rings', description: 'Golden fried onion rings', price: 250, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&q=80', category: 'Sides' },
            { id: 'p6', name: 'Chocolate Shake', description: 'Thick chocolate milkshake', price: 300, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80', category: 'Drinks' },
        ]
    },
    {
        id: '2',
        name: 'KFC',
        rating: 4.3,
        deliveryTime: '15-25 min',
        deliveryFee: 100,
        image: 'https://images.unsplash.com/photo-1513639776629-9be61b903114?w=500&q=80',
        tags: ['Restaurants', 'Chicken', 'Fast Food'],
        isOpen: true,
        distance: '0.8 km',
        products: [
            { id: 'p7', name: 'Zinger Box', description: 'Spicy chicken fillet with fries', price: 950, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&q=80', category: 'Meals' },
            { id: 'p8', name: 'Streetwise 2', description: '2 pieces chicken with chips', price: 550, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80', category: 'Meals' },
            { id: 'p9', name: 'Bucket (8pc)', description: '8 pieces of original recipe chicken', price: 1800, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&q=80', category: 'Buckets' },
            { id: 'p10', name: 'Coleslaw', description: 'Fresh cabbage salad', price: 150, image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=500&q=80', category: 'Sides' },
            { id: 'p11', name: 'Pepsi 500ml', description: 'Chilled soft drink', price: 100, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&q=80', category: 'Drinks' },
        ]
    },
    {
        id: '3',
        name: 'Pizza Hut',
        rating: 4.6,
        deliveryTime: '30-45 min',
        deliveryFee: 200,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
        tags: ['Restaurants', 'Pizza', 'Italian'],
        isOpen: true,
        distance: '2.5 km',
        products: [
            { id: 'p12', name: 'Pepperoni Feast', description: 'Double pepperoni with extra cheese', price: 1200, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', category: 'Pizza' },
            { id: 'p13', name: 'Margherita', description: 'Classic tomato and mozzarella', price: 900, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80', category: 'Pizza' },
            { id: 'p14', name: 'Hawaiian', description: 'Ham and pineapple', price: 1100, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', category: 'Pizza' },
            { id: 'p15', name: 'Garlic Bread', description: 'Toasted bread with garlic butter', price: 350, image: 'https://images.unsplash.com/photo-1573140401552-388e3ead0b5e?w=500&q=80', category: 'Sides' },
            { id: 'p16', name: 'Caesar Salad', description: 'Fresh romaine with caesar dressing', price: 450, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80', category: 'Salads' },
        ]
    },
    {
        id: '4',
        name: 'Nyama Mama',
        rating: 4.7,
        deliveryTime: '35-50 min',
        deliveryFee: 180,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
        tags: ['Restaurants', 'Kenyan', 'African'],
        isOpen: true,
        distance: '3.1 km',
        products: [
            { id: 'p17', name: 'Nyama Choma', description: 'Grilled goat meat with ugali', price: 1400, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&q=80', category: 'Mains' },
            { id: 'p18', name: 'Mukimo', description: 'Mashed peas and potatoes', price: 350, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80', category: 'Sides' },
            { id: 'p19', name: 'Tilapia Fish', description: 'Fried whole tilapia', price: 1200, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80', category: 'Mains' },
            { id: 'p20', name: 'Sukuma Wiki', description: 'Sautéed kale', price: 200, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80', category: 'Sides' },
        ]
    },
    {
        id: '5',
        name: 'Sushi Samba',
        rating: 4.8,
        deliveryTime: '40-55 min',
        deliveryFee: 250,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80',
        tags: ['Restaurants', 'Sushi', 'Japanese'],
        isOpen: false,
        distance: '4.2 km',
        products: [
            { id: 'p21', name: 'California Roll', description: '8 pieces with crab and avocado', price: 850, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80', category: 'Rolls' },
            { id: 'p22', name: 'Salmon Nigiri', description: '6 pieces fresh salmon', price: 1200, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80', category: 'Nigiri' },
            { id: 'p23', name: 'Tempura Shrimp', description: 'Crispy fried shrimp', price: 950, image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=500&q=80', category: 'Appetizers' },
        ]
    },

    // SUPERMARKETS
    {
        id: '6',
        name: 'Naivas Supermarket',
        rating: 4.8,
        deliveryTime: '45-60 min',
        deliveryFee: 200,
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
        tags: ['Supermarkets', 'Groceries', 'Household'],
        isOpen: true,
        distance: '1.5 km',
        products: [
            { id: 'p24', name: 'Milk 500ml', description: 'Fresh full cream milk', price: 65, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&q=80', category: 'Dairy' },
            { id: 'p25', name: 'Bread 400g', description: 'White sandwich bread', price: 60, image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=500&q=80', category: 'Bakery' },
            { id: 'p26', name: 'Eggs (12)', description: 'Fresh farm eggs', price: 280, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80', category: 'Dairy' },
            { id: 'p27', name: 'Rice 2kg', description: 'Pishori rice', price: 320, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80', category: 'Grains' },
            { id: 'p28', name: 'Cooking Oil 1L', description: 'Vegetable cooking oil', price: 350, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80', category: 'Pantry' },
            { id: 'p29', name: 'Tomatoes 1kg', description: 'Fresh tomatoes', price: 120, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500&q=80', category: 'Vegetables' },
            { id: 'p30', name: 'Onions 1kg', description: 'Red onions', price: 100, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&q=80', category: 'Vegetables' },
            { id: 'p31', name: 'Potatoes 2kg', description: 'Irish potatoes', price: 180, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&q=80', category: 'Vegetables' },
            { id: 'p32', name: 'Chicken 1kg', description: 'Fresh chicken', price: 450, image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500&q=80', category: 'Meat' },
            { id: 'p33', name: 'Sugar 2kg', description: 'White sugar', price: 250, image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=500&q=80', category: 'Pantry' },
        ]
    },
    {
        id: '7',
        name: 'Carrefour',
        rating: 4.7,
        deliveryTime: '50-65 min',
        deliveryFee: 220,
        image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&q=80',
        tags: ['Supermarkets', 'Groceries', 'Electronics'],
        isOpen: true,
        distance: '3.8 km',
        products: [
            { id: 'p34', name: 'Pasta 500g', description: 'Italian spaghetti', price: 180, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&q=80', category: 'Pantry' },
            { id: 'p35', name: 'Cheese 200g', description: 'Cheddar cheese', price: 420, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500&q=80', category: 'Dairy' },
            { id: 'p36', name: 'Orange Juice 1L', description: 'Fresh squeezed', price: 280, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80', category: 'Beverages' },
            { id: 'p37', name: 'Cereal 500g', description: 'Corn flakes', price: 350, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=500&q=80', category: 'Breakfast' },
            { id: 'p38', name: 'Coffee 250g', description: 'Ground coffee', price: 550, image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&q=80', category: 'Beverages' },
        ]
    },
    {
        id: '8',
        name: 'Quickmart',
        rating: 4.5,
        deliveryTime: '40-55 min',
        deliveryFee: 180,
        image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&q=80',
        tags: ['Supermarkets', 'Groceries', 'Fresh'],
        isOpen: true,
        distance: '2.2 km',
        products: [
            { id: 'p39', name: 'Yogurt 500ml', description: 'Strawberry yogurt', price: 150, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80', category: 'Dairy' },
            { id: 'p40', name: 'Butter 250g', description: 'Salted butter', price: 320, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&q=80', category: 'Dairy' },
            { id: 'p41', name: 'Bananas 1kg', description: 'Fresh bananas', price: 90, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80', category: 'Fruits' },
            { id: 'p42', name: 'Apples 1kg', description: 'Red apples', price: 280, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80', category: 'Fruits' },
        ]
    },

    // PHARMACIES
    {
        id: '9',
        name: 'Goodlife Pharmacy',
        rating: 4.9,
        deliveryTime: '15-25 min',
        deliveryFee: 100,
        image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&q=80',
        tags: ['Pharmacies', 'Medicine', 'Wellness'],
        isOpen: true,
        distance: '0.5 km',
        products: [
            { id: 'p43', name: 'Paracetamol 500mg', description: 'Pain relief tablets', price: 100, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80', category: 'Medicine' },
            { id: 'p44', name: 'Vitamin C', description: '1000mg tablets', price: 450, image: 'https://images.unsplash.com/photo-1550572017-4a6e24c08e00?w=500&q=80', category: 'Supplements' },
            { id: 'p45', name: 'Hand Sanitizer 500ml', description: 'Antibacterial gel', price: 280, image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500&q=80', category: 'Personal Care' },
            { id: 'p46', name: 'Face Masks (50pc)', description: 'Surgical masks', price: 350, image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500&q=80', category: 'Personal Care' },
            { id: 'p47', name: 'Thermometer', description: 'Digital thermometer', price: 800, image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500&q=80', category: 'Medical Devices' },
        ]
    },
    {
        id: '10',
        name: 'Haltons Pharmacy',
        rating: 4.6,
        deliveryTime: '20-30 min',
        deliveryFee: 120,
        image: 'https://images.unsplash.com/photo-1576602975581-6c1e0c8e5600?w=500&q=80',
        tags: ['Pharmacies', 'Medicine', 'Personal Care'],
        isOpen: true,
        distance: '1.8 km',
        products: [
            { id: 'p48', name: 'Ibuprofen 400mg', description: 'Anti-inflammatory', price: 150, image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80', category: 'Medicine' },
            { id: 'p49', name: 'Cough Syrup', description: 'For dry cough', price: 320, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&q=80', category: 'Medicine' },
            { id: 'p50', name: 'Multivitamins', description: 'Daily vitamins', price: 550, image: 'https://images.unsplash.com/photo-1550572017-4a6e24c08e00?w=500&q=80', category: 'Supplements' },
        ]
    },

    // BAKERIES
    {
        id: '11',
        name: 'Artcaffe',
        rating: 4.6,
        deliveryTime: '30-40 min',
        deliveryFee: 150,
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80',
        tags: ['Bakeries', 'Coffee', 'Breakfast'],
        isOpen: true,
        distance: '2.0 km',
        products: [
            { id: 'p51', name: 'Almond Croissant', description: 'Freshly baked with almond filling', price: 350, image: 'https://images.unsplash.com/photo-1555507036-ab1f40388085?w=500&q=80', category: 'Pastries' },
            { id: 'p52', name: 'Cappuccino', description: 'Double shot espresso with milk', price: 300, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80', category: 'Coffee' },
            { id: 'p53', name: 'Blueberry Muffin', description: 'Fresh blueberries', price: 280, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80', category: 'Pastries' },
            { id: 'p54', name: 'Chocolate Cake Slice', description: 'Rich chocolate cake', price: 420, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80', category: 'Cakes' },
            { id: 'p55', name: 'Latte', description: 'Espresso with steamed milk', price: 320, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80', category: 'Coffee' },
        ]
    },
    {
        id: '12',
        name: 'Java House',
        rating: 4.7,
        deliveryTime: '25-35 min',
        deliveryFee: 140,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80',
        tags: ['Bakeries', 'Coffee', 'Sandwiches'],
        isOpen: true,
        distance: '1.3 km',
        products: [
            { id: 'p56', name: 'Cinnamon Roll', description: 'Warm cinnamon roll with icing', price: 320, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80', category: 'Pastries' },
            { id: 'p57', name: 'Americano', description: 'Black coffee', price: 250, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80', category: 'Coffee' },
            { id: 'p58', name: 'Club Sandwich', description: 'Triple decker with chicken', price: 650, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80', category: 'Sandwiches' },
            { id: 'p59', name: 'Carrot Cake', description: 'Moist carrot cake with cream cheese', price: 450, image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500&q=80', category: 'Cakes' },
        ]
    },
    {
        id: '13',
        name: 'Dormans Coffee',
        rating: 4.5,
        deliveryTime: '28-38 min',
        deliveryFee: 130,
        image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&q=80',
        tags: ['Bakeries', 'Coffee', 'Breakfast'],
        isOpen: true,
        distance: '2.5 km',
        products: [
            { id: 'p60', name: 'Espresso', description: 'Strong black coffee', price: 200, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=80', category: 'Coffee' },
            { id: 'p61', name: 'Scone', description: 'Plain scone with butter', price: 180, image: 'https://images.unsplash.com/photo-1602351447937-745cb720612f?w=500&q=80', category: 'Pastries' },
            { id: 'p62', name: 'Mocha', description: 'Chocolate espresso', price: 350, image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&q=80', category: 'Coffee' },
        ]
    },
];

export const shopApi = {
    getHeroBanners: async (): Promise<HeroBanner[]> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return HERO_BANNERS;
    },
    getCategories: async (): Promise<Category[]> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return CATEGORIES;
    },
    getStores: async (query?: string): Promise<Store[]> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        if (!query) return STORES;

        const lowerQuery = query.toLowerCase();
        return STORES.filter(store =>
            store.name.toLowerCase().includes(lowerQuery) ||
            store.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
            store.products.some(p => p.name.toLowerCase().includes(lowerQuery))
        );
    },
    getStoreById: async (id: string): Promise<Store | undefined> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return STORES.find(s => s.id === id);
    },
    createOrder: async (_order: any): Promise<{ id: string }> => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return { id: Math.random().toString(36).substr(2, 9).toUpperCase() };
    }
};
