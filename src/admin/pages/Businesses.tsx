import React from 'react';
import { Search, Filter, MoreVertical, CheckCircle, XCircle, Eye, Store } from 'lucide-react';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';

// Mock Data
const businesses = [
    { id: 1, name: 'Burger King', category: 'Restaurant', owner: 'James Bond', status: 'Approved', rating: 4.5 },
    { id: 2, name: 'Healthy Greens', category: 'Supermarket', owner: 'Alice Green', status: 'Pending', rating: 0 },
    { id: 3, name: 'City Pharmacy', category: 'Pharmacy', owner: 'Dr. Strange', status: 'Approved', rating: 4.8 },
    { id: 4, name: 'Tech Gadgets', category: 'Retail', owner: 'Tony Stark', status: 'Rejected', rating: 0 },
    { id: 5, name: 'Pizza Hut', category: 'Restaurant', owner: 'Mario Rossi', status: 'Approved', rating: 4.2 },
];

export const BusinessesPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Businesses</h1>
                    <p className="text-slate-500 mt-1">Manage partners, approvals, and store details.</p>
                </div>
                <Button className="bg-primary hover:bg-blue-800 text-white">
                    <Store className="w-4 h-4 mr-2" />
                    Add New Business
                </Button>
            </div>

            <Card className="border-none shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4 bg-white">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search businesses..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
                        <Filter className="w-4 h-4" />
                        Status: All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Business Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Owner</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {businesses.map((biz) => (
                                <tr key={biz.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                                                <Store className="w-5 h-5" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-bold text-slate-900">{biz.name}</div>
                                                <div className="text-xs text-slate-500">ID: #{biz.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {biz.category}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {biz.owner}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${biz.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                                biz.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${biz.status === 'Approved' ? 'bg-green-500' :
                                                    biz.status === 'Pending' ? 'bg-amber-500' : 'bg-red-500'
                                                }`}></span>
                                            {biz.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2">
                                            {biz.status === 'Pending' && (
                                                <>
                                                    <button className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors" title="Approve">
                                                        <CheckCircle className="w-4 h-4" />
                                                    </button>
                                                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors" title="Reject">
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}
                                            <button className="p-2 text-slate-400 hover:text-primary rounded-full hover:bg-primary/5 transition-colors" title="View Details">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
