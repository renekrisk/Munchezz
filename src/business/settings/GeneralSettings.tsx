import React, { useState, useEffect } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { ToggleSwitch } from './components/ToggleSwitch';
import { FileUploader } from './components/FileUploader';

interface GeneralSettingsData {
    storeName: string;
    category: string;
    phone: string;
    email: string;
    address: {
        street: string;
        city: string;
        region: string;
    };
    coordinates: {
        lat: string;
        lng: string;
    };
    logo?: string;
    autoAcceptOrders: boolean;
    serviceTypes: {
        delivery: boolean;
        pickup: boolean;
    };
}

const INITIAL_DATA: GeneralSettingsData = {
    storeName: 'Burger King - Westlands',
    category: 'Fast Food',
    phone: '+254 712 345 678',
    email: 'westlands@burgerking.co.ke',
    address: {
        street: '123 Waiyaki Way',
        city: 'Nairobi',
        region: 'Nairobi County'
    },
    coordinates: {
        lat: '-1.2674',
        lng: '36.8074'
    },
    autoAcceptOrders: true,
    serviceTypes: {
        delivery: true,
        pickup: true
    }
};

export const GeneralSettings: React.FC = () => {
    const [data, setData] = useState<GeneralSettingsData>(INITIAL_DATA);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        // Load from localStorage
        const saved = localStorage.getItem('settings_general');
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load settings');
            }
        }
    }, []);

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!data.storeName.trim()) newErrors.storeName = 'Store name is required';
        if (!data.category.trim()) newErrors.category = 'Category is required';
        if (!data.phone.trim()) newErrors.phone = 'Phone is required';
        if (!data.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Invalid email format';

        if (!data.address.street.trim()) newErrors.street = 'Street is required';
        if (!data.address.city.trim()) newErrors.city = 'City is required';
        if (!data.address.region.trim()) newErrors.region = 'Region is required';

        const lat = parseFloat(data.coordinates.lat);
        const lng = parseFloat(data.coordinates.lng);
        if (isNaN(lat) || lat < -90 || lat > 90) newErrors.lat = 'Invalid latitude';
        if (isNaN(lng) || lng < -180 || lng > 180) newErrors.lng = 'Invalid longitude';

        if (!data.serviceTypes.delivery && !data.serviceTypes.pickup) {
            newErrors.serviceTypes = 'At least one service type must be enabled';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;

        setSaving(true);
        try {
            // Simulate API call with 3% failure
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (Math.random() < 0.03) {
                        reject(new Error('Failed to save settings'));
                    } else {
                        resolve(true);
                    }
                }, 800);
            });

            localStorage.setItem('settings_general', JSON.stringify(data));
            alert('Settings saved successfully!');
        } catch (error) {
            alert('Failed to save settings. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        if (confirm('Are you sure you want to reset to default settings?')) {
            setData(INITIAL_DATA);
            setErrors({});
        }
    };

    const handleLogoUpload = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            setData({ ...data, logo: e.target?.result as string });
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Store Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Store Name *</label>
                        <Input
                            value={data.storeName}
                            onChange={(e) => setData({ ...data, storeName: e.target.value })}
                            placeholder="Enter store name"
                            className={errors.storeName ? 'border-red-500' : ''}
                        />
                        {errors.storeName && <p className="text-sm text-red-600 mt-1">{errors.storeName}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Category *</label>
                        <Input
                            value={data.category}
                            onChange={(e) => setData({ ...data, category: e.target.value })}
                            placeholder="e.g., Fast Food, Restaurant"
                            className={errors.category ? 'border-red-500' : ''}
                        />
                        {errors.category && <p className="text-sm text-red-600 mt-1">{errors.category}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Phone *</label>
                        <Input
                            value={data.phone}
                            onChange={(e) => setData({ ...data, phone: e.target.value })}
                            placeholder="+254 712 345 678"
                            className={errors.phone ? 'border-red-500' : ''}
                        />
                        {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            placeholder="store@example.com"
                            className={errors.email ? 'border-red-500' : ''}
                        />
                        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Business Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Street Address *</label>
                        <Input
                            value={data.address.street}
                            onChange={(e) => setData({ ...data, address: { ...data.address, street: e.target.value } })}
                            placeholder="123 Main Street"
                            className={errors.street ? 'border-red-500' : ''}
                        />
                        {errors.street && <p className="text-sm text-red-600 mt-1">{errors.street}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">City *</label>
                        <Input
                            value={data.address.city}
                            onChange={(e) => setData({ ...data, address: { ...data.address, city: e.target.value } })}
                            placeholder="Nairobi"
                            className={errors.city ? 'border-red-500' : ''}
                        />
                        {errors.city && <p className="text-sm text-red-600 mt-1">{errors.city}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Region/County *</label>
                        <Input
                            value={data.address.region}
                            onChange={(e) => setData({ ...data, address: { ...data.address, region: e.target.value } })}
                            placeholder="Nairobi County"
                            className={errors.region ? 'border-red-500' : ''}
                        />
                        {errors.region && <p className="text-sm text-red-600 mt-1">{errors.region}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Latitude *</label>
                        <Input
                            value={data.coordinates.lat}
                            onChange={(e) => setData({ ...data, coordinates: { ...data.coordinates, lat: e.target.value } })}
                            placeholder="-1.2674"
                            className={errors.lat ? 'border-red-500' : ''}
                        />
                        {errors.lat && <p className="text-sm text-red-600 mt-1">{errors.lat}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Longitude *</label>
                        <Input
                            value={data.coordinates.lng}
                            onChange={(e) => setData({ ...data, coordinates: { ...data.coordinates, lng: e.target.value } })}
                            placeholder="36.8074"
                            className={errors.lng ? 'border-red-500' : ''}
                        />
                        {errors.lng && <p className="text-sm text-red-600 mt-1">{errors.lng}</p>}
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Store Logo</h2>
                <FileUploader
                    onFileSelect={handleLogoUpload}
                    currentFile={data.logo}
                    onRemove={() => setData({ ...data, logo: undefined })}
                    accept="image/*"
                    maxSize={5}
                    label="Upload Store Logo"
                />
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Store Settings</h2>
                <div className="space-y-4">
                    <ToggleSwitch
                        enabled={data.autoAcceptOrders}
                        onChange={(enabled) => setData({ ...data, autoAcceptOrders: enabled })}
                        label="Auto-accept Orders"
                        description="Automatically accept new orders without manual confirmation"
                    />

                    <div className="pt-4 border-t border-slate-200">
                        <h3 className="text-sm font-medium text-slate-900 mb-3">Service Types</h3>
                        <div className="space-y-3">
                            <ToggleSwitch
                                enabled={data.serviceTypes.delivery}
                                onChange={(enabled) => setData({ ...data, serviceTypes: { ...data.serviceTypes, delivery: enabled } })}
                                label="Delivery"
                                description="Offer delivery service to customers"
                            />
                            <ToggleSwitch
                                enabled={data.serviceTypes.pickup}
                                onChange={(enabled) => setData({ ...data, serviceTypes: { ...data.serviceTypes, pickup: enabled } })}
                                label="Pickup"
                                description="Allow customers to pick up orders"
                            />
                        </div>
                        {errors.serviceTypes && <p className="text-sm text-red-600 mt-2">{errors.serviceTypes}</p>}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-slate-200">
                <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                    {saving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save size={18} className="mr-2" />
                            Save Changes
                        </>
                    )}
                </Button>
                <Button
                    onClick={handleReset}
                    variant="outline"
                    disabled={saving}
                >
                    <RotateCcw size={18} className="mr-2" />
                    Reset to Default
                </Button>
            </div>
        </div>
    );
};
