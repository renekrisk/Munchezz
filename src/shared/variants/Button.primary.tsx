import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    variant?: 'blue' | 'red' | 'green' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}

export const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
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

    // Accessible color combinations with proper contrast ratios (4.5:1+)
    // Text always remains white on colored backgrounds for maximum readability
    const variants = {
        blue: "bg-munchezz-blue text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm hover:shadow-lg disabled:bg-blue-300",
        red: "bg-munchezz-red text-white hover:bg-red-700 focus:ring-red-500 shadow-sm hover:shadow-lg disabled:bg-red-300",
        green: "bg-munchezz-green text-white hover:bg-green-700 focus:ring-green-500 shadow-sm hover:shadow-lg disabled:bg-green-300",
        outline: "bg-white text-munchezz-dark border-2 border-munchezz-lightgray hover:bg-munchezz-offwhite hover:border-munchezz-midgray focus:ring-munchezz-blue shadow-sm hover:shadow-md"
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
