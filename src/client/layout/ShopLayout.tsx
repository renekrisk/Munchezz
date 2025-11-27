import React from 'react';
import { Outlet } from 'react-router-dom';

export const ShopLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-white">
            <Outlet />
        </div>
    );
};
