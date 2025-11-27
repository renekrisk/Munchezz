import React, { useState } from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { Settings as SettingsIcon, Clock, Truck, CreditCard, Bell, AlertTriangle } from 'lucide-react';

// Import tab components
import { GeneralSettings } from '../settings/GeneralSettings';
import { StoreHours } from '../settings/StoreHours';
import { DeliverySettings } from '../settings/DeliverySettings';
import { PaymentSettings } from '../settings/PaymentSettings';
import { NotificationsSettings } from '../settings/NotificationsSettings';
import { DangerZone } from '../settings/DangerZone';

type SettingsTab = 'general' | 'hours' | 'delivery' | 'payments' | 'notifications' | 'danger';

export const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState<SettingsTab>('general');

    const tabs = [
        { id: 'general' as SettingsTab, label: 'General', icon: SettingsIcon },
        { id: 'hours' as SettingsTab, label: 'Store Hours', icon: Clock },
        { id: 'delivery' as SettingsTab, label: 'Delivery', icon: Truck },
        { id: 'payments' as SettingsTab, label: 'Payments', icon: CreditCard },
        { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
        { id: 'danger' as SettingsTab, label: 'Danger Zone', icon: AlertTriangle },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'general':
                return <GeneralSettings />;
            case 'hours':
                return <StoreHours />;
            case 'delivery':
                return <DeliverySettings />;
            case 'payments':
                return <PaymentSettings />;
            case 'notifications':
                return <NotificationsSettings />;
            case 'danger':
                return <DangerZone />;
            default:
                return <GeneralSettings />;
        }
    };

    return (
        <PageWrapper title="Settings" subtitle="Manage your store settings and preferences">
            <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
                {/* Sidebar Navigation - Horizontal scroll on mobile, vertical on desktop */}
                <div className="lg:w-64 flex-shrink-0">
                    <nav className="bg-white rounded-lg border border-slate-200 p-2 overflow-x-auto lg:overflow-x-visible">
                        <div className="flex lg:flex-col gap-2 lg:gap-1 min-w-max lg:min-w-0">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                const isDanger = tab.id === 'danger';

                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${isActive
                                                ? isDanger
                                                    ? 'bg-red-50 text-red-700'
                                                    : 'bg-blue-50 text-blue-700'
                                                : isDanger
                                                    ? 'text-red-600 hover:bg-red-50'
                                                    : 'text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                                        <span className="hidden sm:inline">{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 min-w-0">
                    <div className="bg-white rounded-lg border border-slate-200 p-4 sm:p-6">
                        {renderTabContent()}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};
