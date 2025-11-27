import React, { useState, useEffect } from 'react';
import { Save, Send } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { ToggleSwitch } from './components/ToggleSwitch';

interface NotificationSettingsData {
    channels: {
        email: boolean;
        sms: boolean;
        push: boolean;
    };
    events: {
        newOrder: boolean;
        orderCanceled: boolean;
        orderDelivered: boolean;
        lowStock: boolean;
        payoutProcessed: boolean;
    };
    contacts: {
        email: string;
        phone: string;
    };
}

const INITIAL_DATA: NotificationSettingsData = {
    channels: {
        email: true,
        sms: true,
        push: true
    },
    events: {
        newOrder: true,
        orderCanceled: true,
        orderDelivered: true,
        lowStock: true,
        payoutProcessed: true
    },
    contacts: {
        email: 'notifications@burgerking.co.ke',
        phone: '+254 712 345 678'
    }
};

export const NotificationsSettings: React.FC = () => {
    const [data, setData] = useState<NotificationSettingsData>(INITIAL_DATA);
    const [saving, setSaving] = useState(false);
    const [testing, setTesting] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('settings_notifications');
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load notification settings');
            }
        }
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (Math.random() < 0.03) reject(new Error('Failed'));
                    else resolve(true);
                }, 800);
            });
            localStorage.setItem('settings_notifications', JSON.stringify(data));
            alert('Notification settings saved successfully!');
        } catch (error) {
            alert('Failed to save settings. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleTestNotification = async () => {
        setTesting(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert('Test notification sent successfully! Check your email and phone.');
        } catch (error) {
            alert('Failed to send test notification.');
        } finally {
            setTesting(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Notification Channels</h2>
                <div className="space-y-3">
                    <ToggleSwitch
                        enabled={data.channels.email}
                        onChange={(enabled) => setData({ ...data, channels: { ...data.channels, email: enabled } })}
                        label="Email Notifications"
                        description="Receive notifications via email"
                    />
                    <ToggleSwitch
                        enabled={data.channels.sms}
                        onChange={(enabled) => setData({ ...data, channels: { ...data.channels, sms: enabled } })}
                        label="SMS Notifications"
                        description="Receive notifications via SMS"
                    />
                    <ToggleSwitch
                        enabled={data.channels.push}
                        onChange={(enabled) => setData({ ...data, channels: { ...data.channels, push: enabled } })}
                        label="Push Notifications"
                        description="Receive push notifications on your device"
                    />
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Notification Email</label>
                        <Input
                            type="email"
                            value={data.contacts.email}
                            onChange={(e) => setData({ ...data, contacts: { ...data.contacts, email: e.target.value } })}
                            placeholder="notifications@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Notification Phone</label>
                        <Input
                            type="tel"
                            value={data.contacts.phone}
                            onChange={(e) => setData({ ...data, contacts: { ...data.contacts, phone: e.target.value } })}
                            placeholder="+254 712 345 678"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Event Notifications</h2>
                <div className="space-y-3">
                    <ToggleSwitch
                        enabled={data.events.newOrder}
                        onChange={(enabled) => setData({ ...data, events: { ...data.events, newOrder: enabled } })}
                        label="New Order"
                        description="Get notified when a new order is placed"
                    />
                    <ToggleSwitch
                        enabled={data.events.orderCanceled}
                        onChange={(enabled) => setData({ ...data, events: { ...data.events, orderCanceled: enabled } })}
                        label="Order Canceled"
                        description="Get notified when an order is canceled"
                    />
                    <ToggleSwitch
                        enabled={data.events.orderDelivered}
                        onChange={(enabled) => setData({ ...data, events: { ...data.events, orderDelivered: enabled } })}
                        label="Order Delivered"
                        description="Get notified when an order is delivered"
                    />
                    <ToggleSwitch
                        enabled={data.events.lowStock}
                        onChange={(enabled) => setData({ ...data, events: { ...data.events, lowStock: enabled } })}
                        label="Low Stock Alert"
                        description="Get notified when inventory is running low"
                    />
                    <ToggleSwitch
                        enabled={data.events.payoutProcessed}
                        onChange={(enabled) => setData({ ...data, events: { ...data.events, payoutProcessed: enabled } })}
                        label="Payout Processed"
                        description="Get notified when a payout is processed"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-slate-200">
                <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white">
                    {saving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save size={18} className="mr-2" />
                            Save Settings
                        </>
                    )}
                </Button>
                <Button onClick={handleTestNotification} disabled={testing} variant="outline">
                    {testing ? (
                        <>
                            <div className="w-4 h-4 border-2 border-slate-600 border-t-transparent rounded-full animate-spin mr-2" />
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send size={18} className="mr-2" />
                            Test Notification
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};
