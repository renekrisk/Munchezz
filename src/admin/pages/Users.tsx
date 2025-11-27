import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Shield, User, Ban } from 'lucide-react';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';

// Mock Data
const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+254 712 345 678', role: 'Client', status: 'Active', joined: '2023-10-12' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+254 722 123 456', role: 'Rider', status: 'Active', joined: '2023-11-05' },
    { id: 3, name: 'Michael Brown', email: 'michael@example.com', phone: '+254 733 987 654', role: 'Client', status: 'Blocked', joined: '2023-09-20' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+254 744 555 666', role: 'Rider', status: 'Active', joined: '2023-12-01' },
    { id: 5, name: 'David Lee', email: 'david@example.com', phone: '+254 755 111 222', role: 'Client', status: 'Active', joined: '2024-01-15' },
];

export const UsersPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Users Management</h1>
                    <p className="text-slate-500 mt-1">Manage clients, riders, and administrators.</p>
                </div>
                <Button className="bg-primary hover:bg-blue-800 text-white">
                    <User className="w-4 h-4 mr-2" />
                    Add New User
                </Button>
            </div>

            <Card className="border-none shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 flex gap-4 bg-white">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search users by name, email or phone..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
                        <Filter className="w-4 h-4" />
                        Filters
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Joined</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-bold text-slate-900">{user.name}</div>
                                                <div className="text-sm text-slate-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'Rider' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {user.joined}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-primary rounded-full hover:bg-primary/5 transition-colors">
                                                <Shield className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors">
                                                <Ban className="w-4 h-4" />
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

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-white">
                    <div className="text-sm text-slate-500">
                        Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">120</span> results
                    </div>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-slate-200 rounded-md text-sm disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-slate-200 rounded-md text-sm hover:bg-slate-50">Next</button>
                    </div>
                </div>
            </Card>
        </div>
    );
};
