import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
    className = '',
    children,
    noPadding = false,
    ...props
}) => {
    return (
        <div
            className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
            {...props}
        >
            <div className={noPadding ? '' : 'p-4'}>
                {children}
            </div>
        </div>
    );
};
