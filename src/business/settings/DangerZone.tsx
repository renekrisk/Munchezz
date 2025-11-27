import React, { useState } from 'react';
import { AlertTriangle, Pause, Ban, Trash2, Download } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

export const DangerZone: React.FC = () => {
    const [showPauseModal, setShowPauseModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [pauseReason, setPauseReason] = useState('');
    const [deleteConfirmation, setDeleteConfirmation] = useState('');
    const [disableDuration, setDisableDuration] = useState('1');

    const handlePauseStore = async () => {
        if (!pauseReason.trim()) {
            alert('Please provide a reason for pausing the store');
            return;
        }
        if (confirm('Are you sure you want to pause your store? Customers will not be able to place orders.')) {
            alert('Store paused successfully');
            setShowPauseModal(false);
            setPauseReason('');
        }
    };

    const handleDisableOrdering = async () => {
        if (confirm(`Disable ordering for ${disableDuration} hour(s)?`)) {
            alert(`Ordering disabled for ${disableDuration} hour(s)`);
        }
    };

    const handleDeleteStore = async () => {
        if (deleteConfirmation !== 'Burger King - Westlands') {
            alert('Store name does not match. Please type the exact store name.');
            return;
        }
        if (confirm('FINAL WARNING: This action cannot be undone. Delete store permanently?')) {
            alert('Store deletion initiated. You will be logged out.');
            setShowDeleteModal(false);
        }
    };

    const handleExportData = async () => {
        const data = {
            settings: {
                general: JSON.parse(localStorage.getItem('settings_general') || '{}'),
                hours: JSON.parse(localStorage.getItem('settings_hours') || '{}'),
                delivery: JSON.parse(localStorage.getItem('settings_delivery') || '{}'),
                payment: JSON.parse(localStorage.getItem('settings_payment') || '{}'),
                notifications: JSON.parse(localStorage.getItem('settings_notifications') || '{}')
            },
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `store-data-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <AlertTriangle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                    <div>
                        <h3 className="font-semibold text-red-900">Danger Zone</h3>
                        <p className="text-sm text-red-700 mt-1">
                            These actions are destructive and may affect your business operations. Proceed with caution.
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {/* Pause Store */}
                <div className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h3 className="font-medium text-slate-900 flex items-center gap-2">
                                <Pause size={18} />
                                Pause Store
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Temporarily stop accepting new orders. You can resume anytime.
                            </p>
                        </div>
                        <Button
                            onClick={() => setShowPauseModal(true)}
                            variant="outline"
                            className="text-orange-600 border-orange-600 hover:bg-orange-50"
                        >
                            Pause Store
                        </Button>
                    </div>
                </div>

                {/* Disable Ordering */}
                <div className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h3 className="font-medium text-slate-900 flex items-center gap-2">
                                <Ban size={18} />
                                Disable Ordering
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Temporarily disable ordering for a specific duration
                            </p>
                            <div className="mt-3 flex items-center gap-2">
                                <Input
                                    type="number"
                                    value={disableDuration}
                                    onChange={(e) => setDisableDuration(e.target.value)}
                                    min="1"
                                    max="24"
                                    className="w-24"
                                />
                                <span className="text-sm text-slate-600">hour(s)</span>
                            </div>
                        </div>
                        <Button
                            onClick={handleDisableOrdering}
                            variant="outline"
                            className="text-orange-600 border-orange-600 hover:bg-orange-50"
                        >
                            Disable
                        </Button>
                    </div>
                </div>

                {/* Export Data */}
                <div className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h3 className="font-medium text-slate-900 flex items-center gap-2">
                                <Download size={18} />
                                Export Store Data
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Download all your store data as a JSON file
                            </p>
                        </div>
                        <Button onClick={handleExportData} variant="outline">
                            Export Data
                        </Button>
                    </div>
                </div>

                {/* Delete Store */}
                <div className="border border-red-300 bg-red-50 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h3 className="font-medium text-red-900 flex items-center gap-2">
                                <Trash2 size={18} />
                                Delete Store
                            </h3>
                            <p className="text-sm text-red-700 mt-1">
                                Permanently delete your store and all associated data. This action cannot be undone.
                            </p>
                        </div>
                        <Button
                            onClick={() => setShowDeleteModal(true)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Store
                        </Button>
                    </div>
                </div>
            </div>

            {/* Pause Store Modal */}
            {showPauseModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Pause Store</h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Please provide a reason for pausing your store. This will be logged for your records.
                        </p>
                        <textarea
                            value={pauseReason}
                            onChange={(e) => setPauseReason(e.target.value)}
                            placeholder="e.g., Maintenance, Staff shortage, etc."
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg resize-none h-24"
                        />
                        <div className="flex gap-3 mt-4">
                            <Button onClick={handlePauseStore} className="bg-orange-600 hover:bg-orange-700 text-white flex-1">
                                Confirm Pause
                            </Button>
                            <Button onClick={() => setShowPauseModal(false)} variant="outline" className="flex-1">
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Store Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-red-100 rounded-full">
                                <AlertTriangle className="text-red-600" size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-red-900">Delete Store</h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-4">
                            This action is permanent and cannot be undone. All your data, orders, and settings will be permanently deleted.
                        </p>
                        <p className="text-sm font-medium text-slate-900 mb-2">
                            Type your store name to confirm: <span className="font-bold">Burger King - Westlands</span>
                        </p>
                        <Input
                            value={deleteConfirmation}
                            onChange={(e) => setDeleteConfirmation(e.target.value)}
                            placeholder="Burger King - Westlands"
                            className="mb-4"
                        />
                        <div className="flex gap-3">
                            <Button
                                onClick={handleDeleteStore}
                                disabled={deleteConfirmation !== 'Burger King - Westlands'}
                                className="bg-red-600 hover:bg-red-700 text-white flex-1"
                            >
                                Delete Permanently
                            </Button>
                            <Button onClick={() => setShowDeleteModal(false)} variant="outline" className="flex-1">
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
