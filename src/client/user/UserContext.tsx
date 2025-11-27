import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserProfile, Address, PaymentMethod, Order, Preferences } from '../data/mockData';
import {
    mockUserProfile,
    mockAddresses,
    mockPaymentMethods,
    mockOrders,
    mockPreferences
} from '../data/mockData';

interface UserContextType {
    profile: UserProfile;
    addresses: Address[];
    paymentMethods: PaymentMethod[];
    orders: Order[];
    preferences: Preferences;
    updateProfile: (data: Partial<UserProfile>) => void;
    addAddress: (address: Omit<Address, 'id'>) => void;
    updateAddress: (id: string, data: Partial<Address>) => void;
    removeAddress: (id: string) => void;
    setDefaultAddress: (id: string) => void;
    addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
    removePaymentMethod: (id: string) => void;
    setDefaultPaymentMethod: (id: string) => void;
    updatePreferences: (prefs: Partial<Preferences>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

interface UserProviderProps {
    children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
    const [profile, setProfile] = useState<UserProfile>(mockUserProfile);
    const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
    const [orders] = useState<Order[]>(mockOrders);
    const [preferences, setPreferences] = useState<Preferences>(mockPreferences);

    const updateProfile = (data: Partial<UserProfile>) => {
        setProfile(prev => ({ ...prev, ...data }));
    };

    const addAddress = (address: Omit<Address, 'id'>) => {
        const newAddress: Address = {
            ...address,
            id: `addr-${Date.now()}`
        };
        setAddresses(prev => [...prev, newAddress]);
    };

    const updateAddress = (id: string, data: Partial<Address>) => {
        setAddresses(prev =>
            prev.map(addr => (addr.id === id ? { ...addr, ...data } : addr))
        );
    };

    const removeAddress = (id: string) => {
        setAddresses(prev => prev.filter(addr => addr.id !== id));
    };

    const setDefaultAddress = (id: string) => {
        setAddresses(prev =>
            prev.map(addr => ({
                ...addr,
                isDefault: addr.id === id
            }))
        );
    };

    const addPaymentMethod = (method: Omit<PaymentMethod, 'id'>) => {
        const newMethod: PaymentMethod = {
            ...method,
            id: `pay-${Date.now()}`
        };
        setPaymentMethods(prev => [...prev, newMethod]);
    };

    const removePaymentMethod = (id: string) => {
        setPaymentMethods(prev => prev.filter(method => method.id !== id));
    };

    const setDefaultPaymentMethod = (id: string) => {
        setPaymentMethods(prev =>
            prev.map(method => ({
                ...method,
                isDefault: method.id === id
            }))
        );
    };

    const updatePreferences = (prefs: Partial<Preferences>) => {
        setPreferences(prev => ({
            ...prev,
            ...prefs,
            notifications: {
                ...prev.notifications,
                ...(prefs.notifications || {})
            }
        }));
    };

    return (
        <UserContext.Provider
            value={{
                profile,
                addresses,
                paymentMethods,
                orders,
                preferences,
                updateProfile,
                addAddress,
                updateAddress,
                removeAddress,
                setDefaultAddress,
                addPaymentMethod,
                removePaymentMethod,
                setDefaultPaymentMethod,
                updatePreferences
            }}
        >
            {children}
        </UserContext.Provider>
    );
};
