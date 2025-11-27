import React from 'react';

interface CardWrapperProps {
    children: React.ReactNode;
    className?: string;
    padding?: 'sm' | 'md' | 'lg';
    hover?: boolean;
}

export const CardWrapper: React.FC<CardWrapperProps> = ({
    children,
    className = '',
    padding = 'md',
    hover = false
}) => {
    const paddingClasses = {
        sm: 'p-3 sm:p-4',
        md: 'p-4 sm:p-6',
        lg: 'p-6 sm:p-8'
    };

    return (
        <div
            className={`bg-white rounded-lg border border-slate-200 ${paddingClasses[padding]} ${hover ? 'hover:shadow-md transition-shadow duration-200' : ''
                } ${className}`}
        >
            {children}
        </div>
    );
};
