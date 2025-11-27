
export type OrderStatus =
    | 'New'
    | 'Preparing'
    | 'Ready'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';

export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    options?: string[];
}

export interface Customer {
    name: string;
    phone: string;
    address: string;
    coordinates?: { lat: number; lng: number };
}

export interface Order {
    id: string;
    storeId: string;
    customer: Customer;
    items: OrderItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    status: OrderStatus;
    paymentMethod: 'Cash' | 'Card' | 'M-Pesa';
    createdAt: string;
    updatedAt: string;
    prepTime?: number; // in minutes
    riderId?: string;
    rejectionReason?: string;
}

export interface Rider {
    id: string;
    name: string;
    phone: string;
    status: 'Available' | 'Busy' | 'Offline';
    rating: number;
}

export interface Coupon {
    id: string;
    code: string;
    description: string;
    type: 'percentage' | 'fixed';
    value: number;
    minOrder?: number;
    maxUses?: number;
    maxUsesPerUser?: number;
    start: string;
    end: string;
    appliedTo: 'all' | 'categories' | 'products';
    products?: string[];
    categories?: string[];
    uses: number;
    status: 'active' | 'scheduled' | 'expired';
}

export interface Balance {
    available: number;
    pending: number;
    totalMonth: number;
    feesPaid: number;
}

export interface LedgerEntry {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: 'order' | 'payout' | 'fee' | 'refund';
    status: 'completed' | 'pending' | 'failed';
}

export interface PayoutEntry {
    id: string;
    amount: number;
    date: string;
    destination: string;
    status: 'pending' | 'approved' | 'paid' | 'failed';
}

export interface Message {
    id: string;
    conversationId: string;
    senderId: string;
    senderName: string;
    senderRole: 'business' | 'customer' | 'admin';
    text: string;
    attachments?: Attachment[];
    orderId?: string;
    status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
    createdAt: string;
    readAt?: string;
}

export interface Attachment {
    id: string;
    name: string;
    type: string;
    size: number;
    url: string;
}

export interface Conversation {
    id: string;
    storeId: string;
    customerId: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    orderId?: string;
    subject?: string;
    lastMessage?: string;
    lastMessageAt: string;
    unreadCount: number;
    status: 'active' | 'archived';
    tags: string[];
    isPinned: boolean;
    isEscalated: boolean;
    assignedTo?: string;
    createdAt: string;
}

export interface CannedReply {
    id: string;
    storeId: string;
    title: string;
    content: string;
    tags: string[];
    usageCount: number;
    createdAt: string;
}


// Mock Data
const MOCK_BALANCE: Balance = {
    available: 45250,
    pending: 12500,
    totalMonth: 156000,
    feesPaid: 23400
};

const MOCK_LEDGER: LedgerEntry[] = [
    { id: 'tx_1', date: new Date().toISOString(), description: 'Order #ORD-7782', amount: 2350, type: 'order', status: 'completed' },
    { id: 'tx_2', date: new Date().toISOString(), description: 'Platform Fee (15%)', amount: -352.5, type: 'fee', status: 'completed' },
    { id: 'tx_3', date: new Date(Date.now() - 86400000).toISOString(), description: 'Payout to M-Pesa', amount: -15000, type: 'payout', status: 'completed' },
    { id: 'tx_4', date: new Date(Date.now() - 86400000 * 2).toISOString(), description: 'Order #ORD-7750', amount: 1200, type: 'order', status: 'completed' },
    { id: 'tx_5', date: new Date(Date.now() - 86400000 * 3).toISOString(), description: 'Refund #ORD-7749', amount: -850, type: 'refund', status: 'completed' },
];

const MOCK_PAYOUTS: PayoutEntry[] = [
    { id: 'po_1', amount: 15000, date: new Date(Date.now() - 86400000).toISOString(), destination: 'M-Pesa (***678)', status: 'paid' },
    { id: 'po_2', amount: 25000, date: new Date(Date.now() - 86400000 * 7).toISOString(), destination: 'Equity Bank (***990)', status: 'paid' },
    { id: 'po_3', amount: 12500, date: new Date().toISOString(), destination: 'M-Pesa (***678)', status: 'pending' },
];

const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: 'conv_1',
        storeId: 'store1',
        customerId: 'cust_1',
        customerName: 'Sarah M.',
        customerPhone: '+254 712 345 678',
        customerEmail: 'sarah.m@example.com',
        orderId: '#ORD-7782',
        subject: 'Order Inquiry',
        lastMessage: 'Thank you! When will my order arrive?',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        unreadCount: 2,
        status: 'active',
        tags: ['order-linked'],
        isPinned: false,
        isEscalated: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
    },
    {
        id: 'conv_2',
        storeId: 'store1',
        customerId: 'cust_2',
        customerName: 'James K.',
        customerPhone: '+254 722 111 222',
        orderId: '#ORD-7781',
        lastMessage: 'Can I change my delivery address?',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        unreadCount: 0,
        status: 'active',
        tags: ['order-linked'],
        isPinned: true,
        isEscalated: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
    },
    {
        id: 'conv_3',
        storeId: 'store1',
        customerId: 'cust_3',
        customerName: 'David L.',
        customerPhone: '+254 733 444 555',
        subject: 'Refund Request',
        lastMessage: 'I received the wrong items',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        unreadCount: 1,
        status: 'active',
        tags: ['priority', 'refund'],
        isPinned: false,
        isEscalated: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
    }
];

const MOCK_MESSAGES: { [conversationId: string]: Message[] } = {
    'conv_1': [
        {
            id: 'msg_1',
            conversationId: 'conv_1',
            senderId: 'cust_1',
            senderName: 'Sarah M.',
            senderRole: 'customer',
            text: 'Hi, I just placed order #ORD-7782. Can you confirm it?',
            orderId: '#ORD-7782',
            status: 'read',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
            readAt: new Date(Date.now() - 1000 * 60 * 118).toISOString()
        },
        {
            id: 'msg_2',
            conversationId: 'conv_1',
            senderId: 'store1',
            senderName: 'Munchezz Store',
            senderRole: 'business',
            text: 'Hello Sarah! Yes, we have received your order and it\'s being prepared now. Estimated delivery time is 30 minutes.',
            status: 'read',
            createdAt: new Date(Date.now() - 1000 * 60 * 115).toISOString(),
            readAt: new Date(Date.now() - 1000 * 60 * 20).toISOString()
        },
        {
            id: 'msg_3',
            conversationId: 'conv_1',
            senderId: 'cust_1',
            senderName: 'Sarah M.',
            senderRole: 'customer',
            text: 'Thank you! When will my order arrive?',
            status: 'delivered',
            createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString()
        }
    ],
    'conv_2': [
        {
            id: 'msg_4',
            conversationId: 'conv_2',
            senderId: 'cust_2',
            senderName: 'James K.',
            senderRole: 'customer',
            text: 'Can I change my delivery address?',
            status: 'read',
            createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            readAt: new Date(Date.now() - 1000 * 60 * 40).toISOString()
        },
        {
            id: 'msg_5',
            conversationId: 'conv_2',
            senderId: 'store1',
            senderName: 'Munchezz Store',
            senderRole: 'business',
            text: 'Yes, please provide the new address and we\'ll update it right away.',
            status: 'read',
            createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
            readAt: new Date(Date.now() - 1000 * 60 * 35).toISOString()
        }
    ],
    'conv_3': [
        {
            id: 'msg_6',
            conversationId: 'conv_3',
            senderId: 'cust_3',
            senderName: 'David L.',
            senderRole: 'customer',
            text: 'I received the wrong items',
            status: 'delivered',
            createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString()
        }
    ]
};

const MOCK_CANNED_REPLIES: CannedReply[] = [
    {
        id: 'cr_1',
        storeId: 'store1',
        title: 'Order Confirmation',
        content: 'Thank you for your order! We have received it and will start preparing it shortly. You will receive updates as your order progresses.',
        tags: ['order', 'confirmation'],
        usageCount: 45,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString()
    },
    {
        id: 'cr_2',
        storeId: 'store1',
        title: 'Delivery Delay Apology',
        content: 'We sincerely apologize for the delay in your delivery. We are working to get your order to you as soon as possible. Thank you for your patience.',
        tags: ['apology', 'delivery'],
        usageCount: 12,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString()
    },
    {
        id: 'cr_3',
        storeId: 'store1',
        title: 'Refund Process',
        content: 'We have initiated your refund. It will be processed within 3-5 business days and credited back to your original payment method.',
        tags: ['refund', 'payment'],
        usageCount: 8,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString()
    }
];


const MOCK_COUPONS: Coupon[] = [
    {
        id: 'cpn_1',
        code: 'WELCOME20',
        description: '20% off for new customers',
        type: 'percentage',
        value: 20,
        minOrder: 500,
        start: new Date().toISOString(),
        end: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(), // +30 days
        appliedTo: 'all',
        uses: 45,
        status: 'active'
    },
    {
        id: 'cpn_2',
        code: 'LUNCHDEAL',
        description: 'KES 200 off lunch orders',
        type: 'fixed',
        value: 200,
        minOrder: 1000,
        start: new Date().toISOString(),
        end: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // +7 days
        appliedTo: 'categories',
        categories: ['Burgers', 'Pizza'],
        uses: 12,
        status: 'active'
    },
    {
        id: 'cpn_3',
        code: 'EXPIRED50',
        description: 'Flash sale 50% off',
        type: 'percentage',
        value: 50,
        start: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
        end: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
        appliedTo: 'all',
        uses: 150,
        status: 'expired'
    }
];

const MOCK_RIDERS: Rider[] = [
    { id: 'r1', name: 'John Kamau', phone: '+254 712 345 678', status: 'Available', rating: 4.8 },
    { id: 'r2', name: 'Peter Omondi', phone: '+254 722 987 654', status: 'Busy', rating: 4.5 },
    { id: 'r3', name: 'Samuel Njoroge', phone: '+254 733 111 222', status: 'Available', rating: 4.9 },
];

const MOCK_ORDERS: Order[] = [
    {
        id: '#ORD-7782',
        storeId: 'store1',
        customer: { name: 'Sarah M.', phone: '+254 712 345 678', address: 'Westlands, Park Inn, Room 402' },
        items: [
            { name: 'Chicken Burger', quantity: 2, price: 950, options: ['Extra Cheese', 'No Onions'] },
            { name: 'Large Fries', quantity: 1, price: 300 }
        ],
        subtotal: 2200,
        deliveryFee: 150,
        total: 2350,
        status: 'New',
        paymentMethod: 'M-Pesa',
        createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(), // 2 mins ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    },
    {
        id: '#ORD-7781',
        storeId: 'store1',
        customer: { name: 'James K.', phone: '+254 722 111 222', address: 'Kilimani, Yaya Center' },
        items: [
            { name: 'Family Pizza Deal', quantity: 1, price: 2200, options: ['Pepperoni', 'Thin Crust'] }
        ],
        subtotal: 2200,
        deliveryFee: 0,
        total: 2200,
        status: 'Preparing',
        paymentMethod: 'Card',
        createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
        prepTime: 25,
    },
    {
        id: '#ORD-7780',
        storeId: 'store1',
        customer: { name: 'David L.', phone: '+254 733 444 555', address: 'Lavington, Valley Arcade' },
        items: [
            { name: 'Vanilla Milkshake', quantity: 3, price: 450 }
        ],
        subtotal: 1350,
        deliveryFee: 100,
        total: 1450,
        status: 'Ready',
        paymentMethod: 'Cash',
        createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(), // 28 mins ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        prepTime: 15,
    },
    {
        id: '#ORD-7779',
        storeId: 'store1',
        customer: { name: 'Emily R.', phone: '+254 711 999 888', address: 'Kileleshwa, Oloitoktok Rd' },
        items: [
            { name: 'Caesar Salad', quantity: 1, price: 850 }
        ],
        subtotal: 850,
        deliveryFee: 50,
        total: 900,
        status: 'Delivered',
        paymentMethod: 'M-Pesa',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
        riderId: 'r1',
    }
];

// API Functions
export const mockApi = {
    getOrders: async (_storeId: string, status?: OrderStatus): Promise<Order[]> => {
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate latency
        let orders = [...MOCK_ORDERS];
        if (status && status !== 'New') { // 'New' in UI maps to 'New' here, but let's handle 'All' logic in component
            // Actually, let's just return all if no status provided
        }
        // In a real app we'd filter by storeId too
        return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },

    getOrder: async (id: string): Promise<Order | undefined> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_ORDERS.find(o => o.id === id);
    },

    updateOrderStatus: async (id: string, status: OrderStatus, data?: Partial<Order>): Promise<Order> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        const index = MOCK_ORDERS.findIndex(o => o.id === id);
        if (index === -1) throw new Error('Order not found');

        const updatedOrder = {
            ...MOCK_ORDERS[index],
            status,
            updatedAt: new Date().toISOString(),
            ...data
        };
        MOCK_ORDERS[index] = updatedOrder;
        return updatedOrder;
    },

    getRiders: async (): Promise<Rider[]> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        return MOCK_RIDERS;
    },

    bulkImportProducts: async (products: any[], _storeId: string): Promise<{ success: boolean; count: number }> => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Imported products:', products);
        return { success: true, count: products.length };
    },

    // Coupons
    getCoupons: async (_storeId: string): Promise<Coupon[]> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return [...MOCK_COUPONS];
    },

    createCoupon: async (_storeId: string, coupon: Omit<Coupon, 'id' | 'uses' | 'status'>): Promise<Coupon> => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const newCoupon: Coupon = {
            ...coupon,
            id: `cpn_${Math.random().toString(36).substr(2, 9)}`,
            uses: 0,
            status: 'active' // Default status, logic can be refined
        };
        MOCK_COUPONS.unshift(newCoupon);
        return newCoupon;
    },

    updateCoupon: async (id: string, updates: Partial<Coupon>): Promise<Coupon> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        const index = MOCK_COUPONS.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Coupon not found');

        MOCK_COUPONS[index] = { ...MOCK_COUPONS[index], ...updates };
        return MOCK_COUPONS[index];
    },

    deleteCoupon: async (id: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = MOCK_COUPONS.findIndex(c => c.id === id);
        if (index !== -1) {
            MOCK_COUPONS.splice(index, 1);
        }
    },

    toggleCouponStatus: async (id: string): Promise<Coupon> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        const index = MOCK_COUPONS.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Coupon not found');

        const currentStatus = MOCK_COUPONS[index].status;
        const newStatus = currentStatus === 'active' ? 'expired' : 'active'; // Simplified toggle

        MOCK_COUPONS[index] = { ...MOCK_COUPONS[index], status: newStatus };
        return MOCK_COUPONS[index];
    },

    // Financials
    getBalance: async (_storeId: string): Promise<Balance> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        return MOCK_BALANCE;
    },

    getLedger: async (_storeId: string): Promise<LedgerEntry[]> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        return [...MOCK_LEDGER];
    },

    getPayoutHistory: async (_storeId: string): Promise<PayoutEntry[]> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return [...MOCK_PAYOUTS];
    },

    requestPayout: async (_storeId: string, amount: number, destination: string): Promise<PayoutEntry> => {
        await new Promise(resolve => setTimeout(resolve, 1200));

        if (amount > MOCK_BALANCE.available) {
            throw new Error('Insufficient funds');
        }

        const newPayout: PayoutEntry = {
            id: `po_${Math.random().toString(36).substr(2, 9)}`,
            amount,
            date: new Date().toISOString(),
            destination,
            status: 'pending'
        };

        // Update mock data
        MOCK_PAYOUTS.unshift(newPayout);
        MOCK_BALANCE.available -= amount;
        MOCK_BALANCE.pending += amount;

        // Add ledger entry
        MOCK_LEDGER.unshift({
            id: `tx_${Math.random().toString(36).substr(2, 9)}`,
            date: new Date().toISOString(),
            description: 'Payout Request',
            amount: -amount,
            type: 'payout',
            status: 'pending'
        });

        return newPayout;
    },

    // Messages
    getConversations: async (_storeId: string, filters?: { status?: string; search?: string }): Promise<Conversation[]> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        let conversations = [...MOCK_CONVERSATIONS];

        if (filters?.status === 'unread') {
            conversations = conversations.filter(c => c.unreadCount > 0);
        } else if (filters?.status === 'archived') {
            conversations = conversations.filter(c => c.status === 'archived');
        }

        if (filters?.search) {
            const search = filters.search.toLowerCase();
            conversations = conversations.filter(c =>
                c.customerName.toLowerCase().includes(search) ||
                c.customerPhone.includes(search) ||
                c.lastMessage?.toLowerCase().includes(search) ||
                c.orderId?.toLowerCase().includes(search)
            );
        }

        // Sort: pinned first, then by last message time
        return conversations.sort((a, b) => {
            if (a.isPinned && !b.isPinned) return -1;
            if (!a.isPinned && b.isPinned) return 1;
            return new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime();
        });
    },

    getConversation: async (id: string): Promise<{ conversation: Conversation; messages: Message[] }> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const conversation = MOCK_CONVERSATIONS.find(c => c.id === id);
        if (!conversation) throw new Error('Conversation not found');

        const messages = MOCK_MESSAGES[id] || [];
        return { conversation, messages };
    },

    sendMessage: async (conversationId: string, text: string, attachments?: Attachment[], orderId?: string): Promise<Message> => {
        await new Promise(resolve => setTimeout(resolve, 600));

        // Simulate 5% failure rate
        if (Math.random() < 0.05) {
            throw new Error('Failed to send message');
        }

        const newMessage: Message = {
            id: `msg_${Math.random().toString(36).substr(2, 9)}`,
            conversationId,
            senderId: 'store1',
            senderName: 'Munchezz Store',
            senderRole: 'business',
            text,
            attachments,
            orderId,
            status: 'sent',
            createdAt: new Date().toISOString()
        };

        // Update mock data
        if (!MOCK_MESSAGES[conversationId]) {
            MOCK_MESSAGES[conversationId] = [];
        }
        MOCK_MESSAGES[conversationId].push(newMessage);

        // Update conversation
        const conv = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
        if (conv) {
            conv.lastMessage = text.substring(0, 50);
            conv.lastMessageAt = newMessage.createdAt;
        }

        // Simulate delivery after 1s
        setTimeout(() => {
            newMessage.status = 'delivered';
        }, 1000);

        return newMessage;
    },

    createConversation: async (customerId: string, customerName: string, customerPhone: string, orderId?: string): Promise<Conversation> => {
        await new Promise(resolve => setTimeout(resolve, 500));

        const newConversation: Conversation = {
            id: `conv_${Math.random().toString(36).substr(2, 9)}`,
            storeId: 'store1',
            customerId,
            customerName,
            customerPhone,
            orderId,
            lastMessageAt: new Date().toISOString(),
            unreadCount: 0,
            status: 'active',
            tags: orderId ? ['order-linked'] : [],
            isPinned: false,
            isEscalated: false,
            createdAt: new Date().toISOString()
        };

        MOCK_CONVERSATIONS.unshift(newConversation);
        MOCK_MESSAGES[newConversation.id] = [];

        return newConversation;
    },

    updateConversation: async (id: string, updates: Partial<Conversation>): Promise<Conversation> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        const index = MOCK_CONVERSATIONS.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Conversation not found');

        MOCK_CONVERSATIONS[index] = { ...MOCK_CONVERSATIONS[index], ...updates };
        return MOCK_CONVERSATIONS[index];
    },

    escalateConversation: async (id: string): Promise<Conversation> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = MOCK_CONVERSATIONS.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Conversation not found');

        MOCK_CONVERSATIONS[index].isEscalated = true;
        if (!MOCK_CONVERSATIONS[index].tags.includes('escalated')) {
            MOCK_CONVERSATIONS[index].tags.push('escalated');
        }

        return MOCK_CONVERSATIONS[index];
    },

    getCannedReplies: async (_storeId: string): Promise<CannedReply[]> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return [...MOCK_CANNED_REPLIES];
    },

    createCannedReply: async (_storeId: string, reply: Omit<CannedReply, 'id' | 'usageCount' | 'createdAt'>): Promise<CannedReply> => {
        await new Promise(resolve => setTimeout(resolve, 400));

        const newReply: CannedReply = {
            ...reply,
            id: `cr_${Math.random().toString(36).substr(2, 9)}`,
            usageCount: 0,
            createdAt: new Date().toISOString()
        };

        MOCK_CANNED_REPLIES.unshift(newReply);
        return newReply;
    },

    updateCannedReply: async (id: string, updates: Partial<CannedReply>): Promise<CannedReply> => {
        await new Promise(resolve => setTimeout(resolve, 400));
        const index = MOCK_CANNED_REPLIES.findIndex(r => r.id === id);
        if (index === -1) throw new Error('Canned reply not found');

        MOCK_CANNED_REPLIES[index] = { ...MOCK_CANNED_REPLIES[index], ...updates };
        return MOCK_CANNED_REPLIES[index];
    },

    deleteCannedReply: async (id: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const index = MOCK_CANNED_REPLIES.findIndex(r => r.id === id);
        if (index !== -1) {
            MOCK_CANNED_REPLIES.splice(index, 1);
        }
    },

    markMessageAsRead: async (messageId: string): Promise<Message> => {
        await new Promise(resolve => setTimeout(resolve, 200));

        // Find message in all conversations
        for (const convId in MOCK_MESSAGES) {
            const message = MOCK_MESSAGES[convId].find(m => m.id === messageId);
            if (message) {
                message.status = 'read';
                message.readAt = new Date().toISOString();
                return message;
            }
        }

        throw new Error('Message not found');
    },

    uploadAttachment: async (
        file: File,
        onProgress?: (progress: number) => void
    ): Promise<Attachment> => {
        // Simulate 3% failure rate
        if (Math.random() < 0.03) {
            throw new Error('Upload failed. Please try again.');
        }

        // Simulate upload progress
        const duration = 600 + Math.random() * 600; // 600-1200ms
        const steps = 20;
        const stepDuration = duration / steps;

        for (let i = 0; i <= steps; i++) {
            await new Promise(resolve => setTimeout(resolve, stepDuration));
            if (onProgress) {
                onProgress(Math.round((i / steps) * 100));
            }
        }

        // Generate mock URL (using data URL for images, or placeholder for others)
        let url = '';
        if (file.type.startsWith('image/')) {
            // Create data URL for images
            url = await new Promise<string>((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target?.result as string);
                reader.readAsDataURL(file);
            });
        } else {
            // Placeholder for other file types
            url = `https://mock-cdn.munchezz.com/uploads/${Math.random().toString(36).substr(2, 9)}_${file.name}`;
        }

        return {
            id: `att_${Math.random().toString(36).substr(2, 9)}`,
            name: file.name,
            type: file.type,
            size: file.size,
            url
        };
    }
};
