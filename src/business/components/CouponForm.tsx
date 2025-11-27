import React, { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Percent, AlertCircle, Check } from 'lucide-react';
import type { Coupon } from '../../lib/mockApi';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

interface CouponFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (coupon: Omit<Coupon, 'id' | 'uses' | 'status'>) => Promise<void>;
    initialData?: Coupon;
}

export const CouponForm: React.FC<CouponFormProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState<Partial<Coupon>>({
        code: '',
        description: '',
        type: 'percentage',
        value: 0,
        minOrder: 0,
        start: new Date().toISOString().split('T')[0],
        end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        appliedTo: 'all',
        categories: [],
        products: []
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                start: new Date(initialData.start).toISOString().split('T')[0],
                end: new Date(initialData.end).toISOString().split('T')[0]
            });
        } else {
            setFormData({
                code: '',
                description: '',
                type: 'percentage',
                value: 0,
                minOrder: 0,
                start: new Date().toISOString().split('T')[0],
                end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                appliedTo: 'all',
                categories: [],
                products: []
            });
        }
        setErrors({});
    }, [initialData, isOpen]);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.code || formData.code.length < 3) newErrors.code = 'Code must be at least 3 characters';
        if (!formData.description) newErrors.description = 'Description is required';
        if (formData.value === undefined || formData.value <= 0) newErrors.value = 'Value must be greater than 0';
        if (formData.type === 'percentage' && (formData.value || 0) > 100) newErrors.value = 'Percentage cannot exceed 100%';
        if (!formData.start) newErrors.start = 'Start date is required';
        if (!formData.end) newErrors.end = 'End date is required';
        if (formData.start && formData.end && new Date(formData.start) > new Date(formData.end)) {
            newErrors.end = 'End date must be after start date';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            await onSave(formData as any);
            onClose();
        } catch (error) {
            console.error('Failed to save coupon:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl animate-in fade-in zoom-in-95 duration-200">
                <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex justify-between items-center z-10">
                    <h2 className="text-xl font-bold text-slate-900">
                        {initialData ? 'Edit Coupon' : 'Create New Coupon'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Coupon Code</label>
                            <div className="relative">
                                <Input
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                    placeholder="e.g. SUMMER2024"
                                    className="uppercase font-mono tracking-wider"
                                />
                                {formData.code && !errors.code && (
                                    <Check size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500" />
                                )}
                            </div>
                            {errors.code && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.code}</p>}
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Discount Type</label>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'percentage' })}
                                    className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-all ${formData.type === 'percentage' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                >
                                    <Percent size={16} /> Percentage
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'fixed' })}
                                    className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-all ${formData.type === 'fixed' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                >
                                    <DollarSign size={16} /> Fixed Amount
                                </button>
                            </div>
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Description</label>
                            <Input
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="e.g. Get 20% off on all summer drinks"
                            />
                            {errors.description && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.description}</p>}
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Discount Value</label>
                            <div className="relative">
                                <Input
                                    type="number"
                                    value={formData.value}
                                    onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) })}
                                    min="0"
                                    className="pl-8"
                                />
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                                    {formData.type === 'percentage' ? '%' : 'KES'}
                                </span>
                            </div>
                            {errors.value && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.value}</p>}
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Min. Order Amount (Optional)</label>
                            <div className="relative">
                                <Input
                                    type="number"
                                    value={formData.minOrder}
                                    onChange={(e) => setFormData({ ...formData, minOrder: parseFloat(e.target.value) })}
                                    min="0"
                                    className="pl-10"
                                    placeholder="0"
                                />
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">KES</span>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Start Date</label>
                            <div className="relative">
                                <Input
                                    type="date"
                                    value={formData.start}
                                    onChange={(e) => setFormData({ ...formData, start: e.target.value })}
                                    className="pl-10"
                                />
                                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            </div>
                            {errors.start && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.start}</p>}
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">End Date</label>
                            <div className="relative">
                                <Input
                                    type="date"
                                    value={formData.end}
                                    onChange={(e) => setFormData({ ...formData, end: e.target.value })}
                                    className="pl-10"
                                />
                                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            </div>
                            {errors.end && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.end}</p>}
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Apply To</label>
                            <select
                                value={formData.appliedTo}
                                onChange={(e) => setFormData({ ...formData, appliedTo: e.target.value as any })}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            >
                                <option value="all">All Products</option>
                                <option value="categories">Specific Categories</option>
                                <option value="products">Specific Products</option>
                            </select>
                            <p className="text-xs text-slate-500 mt-1">
                                {formData.appliedTo === 'all' && 'This coupon will apply to the entire order subtotal.'}
                                {formData.appliedTo === 'categories' && 'Select categories below (Mock functionality).'}
                                {formData.appliedTo === 'products' && 'Select products below (Mock functionality).'}
                            </p>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Coupon'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
