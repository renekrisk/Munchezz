import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock } from 'lucide-react';
import { Button } from '../../shared/Button';
import { mockApi } from '../../lib/mockApi';
import type { Order, OrderStatus } from '../../lib/mockApi';
import { OrderRow } from '../components/OrderRow';
import { OrderDetails } from './OrderDetails';
import { AcceptOrderModal } from '../components/modals/AcceptOrderModal';
import { RejectOrderModal } from '../components/modals/RejectOrderModal';
import { ReadyOrderModal } from '../components/modals/ReadyOrderModal';
import { AssignRiderModal } from '../components/modals/AssignRiderModal';

export const Orders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<OrderStatus | 'All'>('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Modal States
    const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [isReadyModalOpen, setIsReadyModalOpen] = useState(false);
    const [isRiderModalOpen, setIsRiderModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setIsLoading(true);
        try {
            const data = await mockApi.getOrders('store1');
            setOrders(data);
        } catch (error) {
            console.error('Failed to load orders:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOrderAction = (action: string) => {
        switch (action) {
            case 'accept': setIsAcceptModalOpen(true); break;
            case 'reject': setIsRejectModalOpen(true); break;
            case 'ready': setIsReadyModalOpen(true); break;
            case 'assign_rider': setIsRiderModalOpen(true); break;
            case 'delivered': updateStatus('Delivered'); break;
        }
    };

    const updateStatus = async (status: OrderStatus, data?: any) => {
        if (!selectedOrderId) return;

        setIsProcessing(true);
        try {
            const updatedOrder = await mockApi.updateOrderStatus(selectedOrderId, status, data);
            setOrders(orders.map(o => o.id === selectedOrderId ? updatedOrder : o));

            // Close all modals
            setIsAcceptModalOpen(false);
            setIsRejectModalOpen(false);
            setIsReadyModalOpen(false);
            setIsRiderModalOpen(false);
        } catch (error) {
            console.error('Failed to update order:', error);
            alert('Failed to update order status. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesTab = activeTab === 'All' || order.status === activeTab;
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const selectedOrder = orders.find(o => o.id === selectedOrderId);

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-light text-slate-900">Orders</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage and track your orders in real-time.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all w-64"
                        />
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Filter size={16} />
                        Filter
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-100 flex-shrink-0">
                {['All', 'New', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                    >
                        {tab}
                        <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                            }`}>
                            {tab === 'All' ? orders.length : orders.filter(o => o.status === tab).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="flex gap-6 flex-1 min-h-0">
                {/* Order List */}
                <div className={`w-full lg:w-1/2 overflow-y-auto pr-2 space-y-0 border border-slate-100 rounded-xl bg-white ${selectedOrder ? 'hidden lg:block' : ''}`}>
                    {isLoading ? (
                        <div className="p-8 text-center text-slate-500">Loading orders...</div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="p-8 text-center text-slate-500">No orders found.</div>
                    ) : (
                        filteredOrders.map((order) => (
                            <OrderRow
                                key={order.id}
                                order={order}
                                isSelected={selectedOrderId === order.id}
                                onClick={() => setSelectedOrderId(order.id)}
                            />
                        ))
                    )}
                </div>

                {/* Order Details Panel */}
                <div className={`w-full lg:w-1/2 h-full ${!selectedOrder ? 'hidden lg:block' : ''}`}>
                    {selectedOrder ? (
                        <OrderDetails
                            order={selectedOrder}
                            onAction={handleOrderAction}
                            isProcessing={isProcessing}
                        />
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                            <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                                <Clock size={32} className="text-slate-300" />
                            </div>
                            <p className="font-medium">Select an order to view details</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            <AcceptOrderModal
                isOpen={isAcceptModalOpen}
                onClose={() => setIsAcceptModalOpen(false)}
                onConfirm={(prepTime) => updateStatus('Preparing', { prepTime })}
                isProcessing={isProcessing}
            />
            <RejectOrderModal
                isOpen={isRejectModalOpen}
                onClose={() => setIsRejectModalOpen(false)}
                onConfirm={(reason) => updateStatus('Cancelled', { rejectionReason: reason })}
                isProcessing={isProcessing}
            />
            <ReadyOrderModal
                isOpen={isReadyModalOpen}
                onClose={() => setIsReadyModalOpen(false)}
                onConfirm={() => updateStatus('Ready')}
                isProcessing={isProcessing}
            />
            <AssignRiderModal
                isOpen={isRiderModalOpen}
                onClose={() => setIsRiderModalOpen(false)}
                onConfirm={(riderId) => updateStatus('Out for Delivery', { riderId })}
                isProcessing={isProcessing}
            />
        </div>
    );
};
