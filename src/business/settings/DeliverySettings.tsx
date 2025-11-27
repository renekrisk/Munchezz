import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

interface DeliverySettingsData {
    radius: number; // in km
    deliveryFee: number;
    minimumOrder: number;
    packagingFee: number;
    riderStrategy: 'nearest' | 'highest_rated' | 'round_robin';
}

const INITIAL_DATA: DeliverySettingsData = {
    radius: 5,
    deliveryFee: 150,
    minimumOrder: 500,
    packagingFee: 20,
    riderStrategy: 'nearest'
};

export const DeliverySettings: React.FC = () => {
    const [data, setData] = useState<DeliverySettingsData>(INITIAL_DATA);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('settings_delivery');
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load delivery settings');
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
            localStorage.setItem('settings_delivery', JSON.stringify(data));
            alert('Delivery settings saved successfully!');
        } catch (error) {
            alert('Failed to save settings. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Delivery Zone</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Delivery Radius (km)</label>
                        <Input
                            type="number"
                            value={data.radius}
                            onChange={(e) => setData({ ...data, radius: parseFloat(e.target.value) || 0 })}
                            min="0"
                            step="0.5"
                        />
                        <p className="text-xs text-slate-500 mt-1">Maximum distance for deliveries</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Delivery Fee (KES)</label>
                        <Input
                            type="number"
                            value={data.deliveryFee}
                            onChange={(e) => setData({ ...data, deliveryFee: parseFloat(e.target.value) || 0 })}
                            min="0"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Minimum Order (KES)</label>
                        <Input
                            type="number"
                            value={data.minimumOrder}
                            onChange={(e) => setData({ ...data, minimumOrder: parseFloat(e.target.value) || 0 })}
                            min="0"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Packaging Fee (KES)</label>
                        <Input
                            type="number"
                            value={data.packagingFee}
                            onChange={(e) => setData({ ...data, packagingFee: parseFloat(e.target.value) || 0 })}
                            min="0"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Rider Assignment Strategy</h2>
                <div className="space-y-3">
                    {[
                        { value: 'nearest', label: 'Nearest Rider', description: 'Assign to the closest available rider' },
                        { value: 'highest_rated', label: 'Highest Rated', description: 'Assign to the rider with the best rating' },
                        { value: 'round_robin', label: 'Round Robin', description: 'Distribute orders evenly among riders' }
                    ].map(strategy => (
                        <label key={strategy.value} className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                            <input
                                type="radio"
                                name="riderStrategy"
                                value={strategy.value}
                                checked={data.riderStrategy === strategy.value}
                                onChange={(e) => setData({ ...data, riderStrategy: e.target.value as any })}
                                className="mt-1"
                            />
                            <div>
                                <div className="font-medium text-slate-900">{strategy.label}</div>
                                <div className="text-sm text-slate-500">{strategy.description}</div>
                            </div>
                        </label>
                    ))}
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
            </div>
        </div>
    );
};
