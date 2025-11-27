import React, { useState } from 'react';
import { Search, Filter, AlertCircle, Save, RotateCcw } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Card } from '../../shared/Card';

interface InventoryItem {
    id: number;
    name: string;
    sku: string;
    category: string;
    currentStock: number;
    minStock: number;
    unit: string;
    lastUpdated: string;
    status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export const Inventory: React.FC = () => {
    // Mock Data
    const [items, setItems] = useState<InventoryItem[]>([
        { id: 1, name: 'Burger Buns', sku: 'ING-001', category: 'Bakery', currentStock: 150, minStock: 50, unit: 'pcs', lastUpdated: '2 hours ago', status: 'In Stock' },
        { id: 2, name: 'Beef Patties', sku: 'ING-002', category: 'Meat', currentStock: 45, minStock: 40, unit: 'pcs', lastUpdated: '1 day ago', status: 'In Stock' },
        { id: 3, name: 'Cheddar Cheese', sku: 'ING-003', category: 'Dairy', currentStock: 12, minStock: 20, unit: 'packs', lastUpdated: '3 hours ago', status: 'Low Stock' },
        { id: 4, name: 'Coca Cola 500ml', sku: 'bev-001', category: 'Beverages', currentStock: 3, minStock: 24, unit: 'bottles', lastUpdated: '5 mins ago', status: 'Low Stock' },
        { id: 5, name: 'Chicken Wings', sku: 'ING-005', category: 'Meat', currentStock: 0, minStock: 10, unit: 'kg', lastUpdated: '1 hour ago', status: 'Out of Stock' },
    ]);

    const [hasChanges, setHasChanges] = useState(false);

    const handleStockChange = (id: number, newValue: string) => {
        const value = parseInt(newValue) || 0;
        setItems(items.map(item => {
            if (item.id === id) {
                let status: InventoryItem['status'] = 'In Stock';
                if (value === 0) status = 'Out of Stock';
                else if (value <= item.minStock) status = 'Low Stock';

                return { ...item, currentStock: value, status };
            }
            return item;
        }));
        setHasChanges(true);
    };

    const handleSave = () => {
        // API call would go here
        setHasChanges(false);
        alert('Inventory updated successfully!');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-light text-slate-900">Inventory Management</h1>
                    <p className="text-slate-500 text-sm mt-1">Track stock levels and manage reordering.</p>
                </div>
                <div className="flex gap-3">
                    {hasChanges && (
                        <Button onClick={handleSave} className="bg-green-600 text-white hover:bg-green-700 animate-pulse">
                            <Save size={18} className="mr-2" />
                            Save Changes
                        </Button>
                    )}
                    <Button variant="outline" className="gap-2">
                        <RotateCcw size={16} />
                        History
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border border-slate-100 bg-white shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                            <AlertCircle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Low Stock Items</p>
                            <h3 className="text-2xl font-semibold text-slate-900">{items.filter(i => i.status === 'Low Stock').length}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 border border-slate-100 bg-white shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                            <AlertCircle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Out of Stock</p>
                            <h3 className="text-2xl font-semibold text-slate-900">{items.filter(i => i.status === 'Out of Stock').length}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 border border-slate-100 bg-white shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Filter size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Total Items</p>
                            <h3 className="text-2xl font-semibold text-slate-900">{items.length}</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="border border-slate-100 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search by name or SKU..."
                            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <Button variant="outline" size="sm" className="gap-2">
                            <Filter size={16} />
                            Filter Status
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4">Item Name</th>
                                <th className="px-6 py-4">SKU</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Stock Level</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Last Updated</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {items.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">{item.sku}</td>
                                    <td className="px-6 py-4 text-slate-500">{item.category}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={item.currentStock}
                                                onChange={(e) => handleStockChange(item.id, e.target.value)}
                                                className="w-20 px-2 py-1 border border-slate-200 rounded-md text-center focus:ring-2 focus:ring-slate-200 focus:outline-none"
                                            />
                                            <span className="text-slate-400 text-xs">{item.unit}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'In Stock' ? 'bg-green-50 text-green-700' :
                                            item.status === 'Low Stock' ? 'bg-orange-50 text-orange-700' :
                                                'bg-red-50 text-red-700'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-400 text-xs">{item.lastUpdated}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
