import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Tag } from 'lucide-react';
import { mockApi, type Coupon } from '../../lib/mockApi';
import { Button } from '../../shared/Button';
import { CouponCard } from '../components/CouponCard';
import { CouponForm } from '../components/CouponForm';

export const PromotionsPage: React.FC = () => {
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCoupon, setEditingCoupon] = useState<Coupon | undefined>(undefined);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'scheduled' | 'expired'>('all');

    useEffect(() => {
        loadCoupons();
    }, []);

    const loadCoupons = async () => {
        setLoading(true);
        try {
            const data = await mockApi.getCoupons('store1');
            setCoupons(data);
        } catch (error) {
            console.error('Failed to load coupons:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingCoupon(undefined);
        setIsFormOpen(true);
    };

    const handleEdit = (coupon: Coupon) => {
        setEditingCoupon(coupon);
        setIsFormOpen(true);
    };

    const handleSave = async (couponData: Omit<Coupon, 'id' | 'uses' | 'status'>) => {
        try {
            if (editingCoupon) {
                await mockApi.updateCoupon(editingCoupon.id, couponData);
            } else {
                await mockApi.createCoupon('store1', couponData);
            }
            await loadCoupons();
        } catch (error) {
            console.error('Failed to save coupon:', error);
            throw error;
        }
    };

    const handleToggleStatus = async (id: string) => {
        try {
            await mockApi.toggleCouponStatus(id);
            await loadCoupons();
        } catch (error) {
            console.error('Failed to toggle status:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this coupon? This action cannot be undone.')) {
            try {
                await mockApi.deleteCoupon(id);
                await loadCoupons();
            } catch (error) {
                console.error('Failed to delete coupon:', error);
            }
        }
    };

    const filteredCoupons = coupons.filter(coupon => {
        const matchesSearch = coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
            coupon.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || coupon.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Promotions & Coupons</h1>
                    <p className="text-slate-500 mt-1">Create discounts that boost your sales and customer loyalty.</p>
                </div>
                <Button onClick={handleCreate} className="bg-primary hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                    <Plus size={20} className="mr-2" />
                    New Coupon
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by code or description..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                    <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    {(['all', 'active', 'scheduled', 'expired'] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize whitespace-nowrap transition-colors ${statusFilter === status
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-48 bg-slate-100 rounded-xl animate-pulse" />
                    ))}
                </div>
            ) : filteredCoupons.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCoupons.map((coupon) => (
                        <CouponCard
                            key={coupon.id}
                            coupon={coupon}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onToggleStatus={handleToggleStatus}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Tag className="w-8 h-8 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No coupons found</h3>
                    <p className="text-slate-500 mt-1 max-w-sm mx-auto">
                        {searchQuery || statusFilter !== 'all'
                            ? 'Try adjusting your search or filters to find what you\'re looking for.'
                            : 'Get started by creating your first coupon code to attract more customers.'}
                    </p>
                    {!searchQuery && statusFilter === 'all' && (
                        <Button onClick={handleCreate} variant="outline" className="mt-6">
                            Create Coupon
                        </Button>
                    )}
                </div>
            )}

            <CouponForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSave={handleSave}
                initialData={editingCoupon}
            />
        </div>
    );
};
