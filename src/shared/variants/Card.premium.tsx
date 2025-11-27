import React from 'react';

interface CardPremiumProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    hover?: boolean;
}

export const CardPremium: React.FC<CardPremiumProps> = ({
    children,
    className = '',
    onClick,
    hover = true
}) => {
    return (
        <div
            onClick={onClick}
            className={`
        bg-white rounded-xl border border-munchezz-lightgray shadow-subtle overflow-hidden
        ${hover ? 'transition-all duration-200 hover:shadow-premium hover:-translate-y-0.5' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
        >
            {children}
        </div>
    );
};
