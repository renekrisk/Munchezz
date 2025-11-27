import React from 'react';

interface PageWrapperProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    action?: React.ReactNode;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children, title, subtitle, action }) => {
    return (
        <div className="space-y-4 md:space-y-6">
            {(title || subtitle || action) && (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                    <div className="min-w-0 flex-1">
                        {title && <h1 className="text-xl sm:text-2xl font-bold text-slate-900 truncate">{title}</h1>}
                        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
                    </div>
                    {action && <div className="flex-shrink-0 w-full sm:w-auto">{action}</div>}
                </div>
            )}
            {children}
        </div>
    );
};
