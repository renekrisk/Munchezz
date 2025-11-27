import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    ClipboardList,
    Upload,
    Tag,
    DollarSign,
    MessageSquare,
    Settings,
    LogOut,
    Clock,
    BarChart2
} from 'lucide-react';

export const Sidebar: React.FC = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/seller/dashboard' },
        { icon: Package, label: 'Products', path: '/seller/products' },
        { icon: ShoppingBag, label: 'Orders', path: '/seller/orders' },
        { icon: ClipboardList, label: 'Inventory', path: '/seller/inventory' },
        { icon: BarChart2, label: 'Analytics', path: '/seller/analytics' },
        { icon: Upload, label: 'Import', path: '/seller/import' },
        { icon: Tag, label: 'Promotions', path: '/seller/promotions' },
        { icon: Clock, label: 'Hours', path: '/seller/hours' },
        { icon: DollarSign, label: 'Payouts', path: '/seller/payouts' },
        { icon: MessageSquare, label: 'Messages', path: '/seller/messages' },
        { icon: Settings, label: 'Settings', path: '/seller/settings' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col shadow-sm">
            {/* Logo */}
            <div className="p-6 border-b border-slate-100">
                <Link to="/seller/dashboard" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        M
                    </div>
                    <span className="text-xl font-light tracking-tight text-slate-900">
                        Munchezz
                        <span className="font-medium text-xs align-top ml-1 text-slate-400">BIZ</span>
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${isActive(item.path)
                                ? 'bg-slate-900 text-white font-medium shadow-sm'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                    >
                        <item.icon size={18} strokeWidth={isActive(item.path) ? 2.5 : 2} />
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-slate-100">
                <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 w-full transition-colors">
                    <LogOut size={18} />
                    Log Out
                </button>
            </div>
        </aside>
    );
};
