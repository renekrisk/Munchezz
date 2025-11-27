import React from 'react';
import { Edit2, Trash2, Power, Calendar, Users, Tag } from 'lucide-react';
import type { Coupon } from '../../lib/mockApi';
import { Card } from '../../shared/Card';

interface CouponCardProps {
    coupon: Coupon;
    onEdit: (coupon: Coupon) => void;
    onDelete: (id: string) => void;
    onToggleStatus: (id: string) => void;
}

export const CouponCard: React.FC<CouponCardProps> = ({ coupon, onEdit, onDelete, onToggleStatus }) => {
    const isExpired = new Date(coupon.end) < new Date();
    const isActive = coupon.status === 'active' && !isExpired;

    const statusColor = isActive
        ? 'bg-green-100 text-green-700'
        : coupon.status === 'scheduled'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-slate-100 text-slate-500';

    return (
        <Card className="group relative overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300">
            {/* Status Stripe */}
            <div className={`absolute top-0 left-0 w-1 h-full ${isActive ? 'bg-green-500' : coupon.status === 'scheduled' ? 'bg-blue-500' : 'bg-slate-300'}`} />

            <div className="p-5 pl-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${statusColor}`}>
                                {isExpired ? 'Expired' : coupon.status}
                            </span>
                            {coupon.type === 'percentage' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-700 uppercase tracking-wider">
                                    {coupon.value}% OFF
                                </span>
                            )}
                            {coupon.type === 'fixed' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 uppercase tracking-wider">
                                    KES {coupon.value} OFF
                                </span>
                            )}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight">{coupon.code}</h3>
                        <p className="text-sm text-slate-500 line-clamp-1">{coupon.description}</p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={() => onEdit(coupon)}
                            className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                            title="Edit Coupon"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button
                            onClick={() => onToggleStatus(coupon.id)}
                            className={`p-2 rounded-full transition-colors ${isActive ? 'text-green-500 hover:bg-green-50' : 'text-slate-400 hover:text-green-500 hover:bg-green-50'}`}
                            title={isActive ? 'Deactivate' : 'Activate'}
                        >
                            <Power size={16} />
                        </button>
                        <button
                            onClick={() => onDelete(coupon.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            title="Delete Coupon"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar size={14} className="text-slate-400" />
                        <span>
                            {new Date(coupon.end).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Users size={14} className="text-slate-400" />
                        <span>{coupon.uses} uses</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 col-span-2">
                        <Tag size={14} className="text-slate-400" />
                        <span className="truncate">
                            {coupon.appliedTo === 'all' ? 'All Products' :
                                coupon.appliedTo === 'categories' ? `Categories: ${coupon.categories?.join(', ')}` :
                                    `Specific Products (${coupon.products?.length})`}
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
};
