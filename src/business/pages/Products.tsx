import React, { useState } from 'react';
import { Plus, Search, Filter, Edit2, Copy, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Card } from '../../shared/Card';
import { ProductForm } from '../components/ProductForm';

export const Products: React.FC = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    // Mock Data
    const [products, setProducts] = useState([
        { id: 1, name: 'Double Cheese Burger', price: '950', category: 'Burgers', stock: 'Unlimited', status: 'Active', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
        { id: 2, name: 'Pepperoni Pizza', price: '1200', category: 'Pizza', stock: '15', status: 'Active', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
        { id: 3, name: 'Vanilla Milkshake', price: '450', category: 'Drinks', stock: '8', status: 'Low Stock', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
        { id: 4, name: 'Caesar Salad', price: '850', category: 'Salads', stock: 'Unlimited', status: 'Active', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
        { id: 5, name: 'Spicy Wings (6pcs)', price: '600', category: 'Starters', stock: '0', status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    ]);

    const handleCreate = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleEdit = (product: any) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleSubmit = (data: any) => {
        if (editingProduct) {
            // Update existing
            setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...data } : p));
        } else {
            // Create new
            setProducts([...products, { ...data, id: Date.now(), status: 'Active', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' }]);
        }
        setIsFormOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleDuplicate = (product: any) => {
        const newProduct = { ...product, id: Date.now(), name: `Copy of ${product.name}` };
        setProducts([...products, newProduct]);
    };

    const toggleStatus = (id: number) => {
        setProducts(products.map(p => {
            if (p.id === id) {
                return { ...p, status: p.status === 'Active' ? 'Inactive' : 'Active' };
            }
            return p;
        }));
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-light text-slate-900">Products</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage your menu items and inventory.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white hover:bg-slate-800">
                    <Plus size={18} className="mr-2" />
                    Add Product
                </Button>
            </div>

            <Card className="border border-slate-100 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                            <Filter size={16} />
                            Filter
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 w-16">Image</th>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden">
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-900">{product.name}</td>
                                    <td className="px-6 py-4 text-slate-500">
                                        <span className="px-2 py-1 bg-slate-100 rounded-md text-xs">{product.category}</span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-900">KES {product.price}</td>
                                    <td className="px-6 py-4 text-slate-500">{product.stock}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.status === 'Active' ? 'bg-green-50 text-green-700' :
                                            product.status === 'Low Stock' ? 'bg-orange-50 text-orange-700' :
                                                product.status === 'Out of Stock' ? 'bg-red-50 text-red-700' :
                                                    'bg-slate-100 text-slate-600'
                                            }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => toggleStatus(product.id)}
                                                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                                title={product.status === 'Active' ? 'Deactivate' : 'Activate'}
                                            >
                                                {product.status === 'Active' ? <Eye size={16} /> : <EyeOff size={16} />}
                                            </button>
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDuplicate(product)}
                                                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                                title="Duplicate"
                                            >
                                                <Copy size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                    <span>Showing 1-5 of {products.length} products</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
                    </div>
                </div>
            </Card>

            <ProductForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleSubmit}
                initialData={editingProduct}
            />
        </div>
    );
};
