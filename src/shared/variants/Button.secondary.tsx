import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonSecondaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    variant?: 'blue' | 'red' | 'green' | 'gray';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}

export const ButtonSecondary: React.FC<ButtonSecondaryProps> = ({
    children,
    isLoading,
    variant = 'blue',
    size = 'md',
    fullWidth = false,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 disabled:hover:scale-100";

    // Outline/secondary buttons with accessible hover states
    // Border and text color match, hover adds background tint
    const variants = {
        blue: "bg-white border-2 border-munchezz-blue text-munchezz-blue hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 focus:ring-blue-500 disabled:border-blue-200 disabled:text-blue-200",
        red: "bg-white border-2 border-munchezz-red text-munchezz-red hover:bg-red-50 hover:border-red-700 hover:text-red-700 focus:ring-red-500 disabled:border-red-200 disabled:text-red-200",
        green: "bg-white border-2 border-munchezz-green text-munchezz-green hover:bg-green-50 hover:border-green-700 hover:text-green-700 focus:ring-green-500 disabled:border-green-200 disabled:text-green-200",
        gray: "bg-white border-2 border-munchezz-midgray text-munchezz-dark hover:bg-gray-50 hover:border-munchezz-dark focus:ring-munchezz-midgray disabled:border-munchezz-lightgray disabled:text-munchezz-midgray"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2.5 text-base",
        lg: "px-6 py-3.5 text-lg"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
            disabled={isLoading || disabled}
            aria-busy={isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />}
            {children}
        </button>
    );
};
