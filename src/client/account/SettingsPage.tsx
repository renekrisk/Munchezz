import React from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import { Card } from '../../shared/Card';

export const SettingsPage: React.FC = () => {
    const { preferences, updatePreferences } = useUser();

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Settings</h1>
                <p className="text-slate-600">Manage your app preferences</p>
            </motion.div>

            <div className="space-y-6">
                {/* Appearance */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Appearance</h3>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-slate-900">Theme</p>
                                <p className="text-sm text-slate-600">Choose your preferred theme</p>
                            </div>
                            <select
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                value={preferences.theme}
                                onChange={(e) => updatePreferences({ theme: e.target.value as 'light' | 'dark' })}
                            >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                            </select>
                        </div>
                    </Card>
                </motion.div>

                {/* Notifications */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Notifications</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-900">Order Updates</p>
                                    <p className="text-sm text-slate-600">Get notified about your order status</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        updatePreferences({
                                            notifications: {
                                                ...preferences.notifications,
                                                orderUpdates: !preferences.notifications.orderUpdates
                                            }
                                        })
                                    }
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${preferences.notifications.orderUpdates ? 'bg-primary' : 'bg-slate-300'
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.notifications.orderUpdates ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                    />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-900">Promotions</p>
                                    <p className="text-sm text-slate-600">Receive updates about deals and offers</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        updatePreferences({
                                            notifications: {
                                                ...preferences.notifications,
                                                promotions: !preferences.notifications.promotions
                                            }
                                        })
                                    }
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${preferences.notifications.promotions ? 'bg-primary' : 'bg-slate-300'
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.notifications.promotions ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Language */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Language</h3>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-slate-900">App Language</p>
                                <p className="text-sm text-slate-600">Choose your preferred language</p>
                            </div>
                            <select
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                value={preferences.language}
                                onChange={(e) => updatePreferences({ language: e.target.value as 'en' | 'sw' })}
                            >
                                <option value="en">English</option>
                                <option value="sw">Kiswahili</option>
                            </select>
                        </div>
                    </Card>
                </motion.div>

                {/* Security */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Security</h3>
                        <button
                            type="button"
                            onClick={() => alert('Change password feature coming soon!')}
                            className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Change Password
                        </button>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};
