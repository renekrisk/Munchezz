import React from 'react';
import { AlertCircle, Check, X } from 'lucide-react';

export interface ImportRow {
    id: string;
    name: string;
    price: string;
    sku: string;
    category: string;
    stock: string;
    image: string;
    errors: string[];
}

interface ImportPreviewTableProps {
    data: ImportRow[];
    onUpdateRow: (id: string, field: keyof ImportRow, value: string) => void;
    onRemoveRow: (id: string) => void;
}

export const ImportPreviewTable: React.FC<ImportPreviewTableProps> = ({ data, onUpdateRow, onRemoveRow }) => {
    return (
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                    <tr>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Product Name <span className="text-red-500">*</span></th>
                        <th className="px-4 py-3">Price (KES) <span className="text-red-500">*</span></th>
                        <th className="px-4 py-3">SKU</th>
                        <th className="px-4 py-3">Category <span className="text-red-500">*</span></th>
                        <th className="px-4 py-3">Stock</th>
                        <th className="px-4 py-3">Image URL</th>
                        <th className="px-4 py-3 w-10"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                    {data.map((row) => (
                        <tr key={row.id} className={`group hover:bg-slate-50 transition-colors ${row.errors.length > 0 ? 'bg-red-50/30' : ''}`}>
                            <td className="px-4 py-3">
                                {row.errors.length > 0 ? (
                                    <div className="group/tooltip relative">
                                        <AlertCircle size={18} className="text-red-500" />
                                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 w-48 p-2 bg-slate-900 text-white text-xs rounded shadow-lg z-10 hidden group-hover/tooltip:block">
                                            {row.errors.join(', ')}
                                        </div>
                                    </div>
                                ) : (
                                    <Check size={18} className="text-green-500" />
                                )}
                            </td>
                            <td className="px-4 py-2">
                                <input
                                    type="text"
                                    value={row.name}
                                    onChange={(e) => onUpdateRow(row.id, 'name', e.target.value)}
                                    className={`w-full bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1 ${row.errors.includes('Name required') ? 'border-red-300 bg-red-50' : ''}`}
                                    placeholder="Product Name"
                                />
                            </td>
                            <td className="px-4 py-2">
                                <input
                                    type="number"
                                    value={row.price}
                                    onChange={(e) => onUpdateRow(row.id, 'price', e.target.value)}
                                    className={`w-24 bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1 ${row.errors.includes('Invalid price') ? 'border-red-300 bg-red-50' : ''}`}
                                    placeholder="0.00"
                                />
                            </td>
                            <td className="px-4 py-2">
                                <input
                                    type="text"
                                    value={row.sku}
                                    onChange={(e) => onUpdateRow(row.id, 'sku', e.target.value)}
                                    className="w-24 bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1"
                                    placeholder="SKU"
                                />
                            </td>
                            <td className="px-4 py-2">
                                <select
                                    value={row.category}
                                    onChange={(e) => onUpdateRow(row.id, 'category', e.target.value)}
                                    className={`bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1 ${row.errors.includes('Category required') ? 'border-red-300 bg-red-50' : ''}`}
                                >
                                    <option value="">Select...</option>
                                    <option value="Fast Food">Fast Food</option>
                                    <option value="Drinks">Drinks</option>
                                    <option value="Desserts">Desserts</option>
                                    <option value="Healthy">Healthy</option>
                                </select>
                            </td>
                            <td className="px-4 py-2">
                                <input
                                    type="number"
                                    value={row.stock}
                                    onChange={(e) => onUpdateRow(row.id, 'stock', e.target.value)}
                                    className="w-20 bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1"
                                    placeholder="0"
                                />
                            </td>
                            <td className="px-4 py-2">
                                <input
                                    type="text"
                                    value={row.image}
                                    onChange={(e) => onUpdateRow(row.id, 'image', e.target.value)}
                                    className="w-32 bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-1 truncate text-slate-400 focus:text-slate-900"
                                    placeholder="https://..."
                                />
                            </td>
                            <td className="px-4 py-2 text-right">
                                <button
                                    onClick={() => onRemoveRow(row.id)}
                                    className="text-slate-300 hover:text-red-500 transition-colors p-1"
                                >
                                    <X size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {data.length === 0 && (
                <div className="p-8 text-center text-slate-400 text-sm">
                    No data to preview. Upload a file to get started.
                </div>
            )}
        </div>
    );
};
