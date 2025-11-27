import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Store,
    ShoppingBag,
    Wallet,
    BarChart3,
    Settings,
    LogOut
} from 'lucide-react';

const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin' },
    { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: Store, label: 'Businesses', path: '/admin/businesses' },
    { icon: ShoppingBag, label: 'Orders', path: '/admin/orders' },
    { icon: Wallet, label: 'Payouts', path: '/admin/payouts' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
];

export const AdminSidebar: React.FC = () => {
    return (
        <aside className="w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0 z-30 flex flex-col">
            <div className="h-16 flex items-center px-6 border-b border-slate-100">
                <span className="text-2xl font-bold text-primary tracking-tight">Munchezz<span className="text-slate-400 text-xs ml-1 font-normal">Admin</span></span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                {sidebarLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/admin'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                ? 'bg-primary/5 text-primary'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                    </NavLink>
                ))}

                <div className="pt-6 mt-6 border-t border-slate-100">
                    <NavLink
                        to="/admin/settings"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                ? 'bg-primary/5 text-primary'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        <Settings className="w-5 h-5" />
                        Settings
                    </NavLink>
                </div>
            </nav>

            <div className="p-4 border-t border-slate-100">
                <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
};
