import React from 'react';

interface CategoryPillMinimalProps {
    name: string;
    icon?: string;
    isActive?: boolean;
    onClick?: () => void;
}

export const CategoryPillMinimal: React.FC<CategoryPillMinimalProps> = ({
    name,
    icon,
    isActive,
    onClick
}) => {
    return (
        <button
            onClick={onClick}
            className={`
        flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-300 ease-out whitespace-nowrap
        transform hover:scale-105 active:scale-95
        ${isActive
                    ? 'bg-munchezz-blue text-white border-munchezz-blue shadow-lg shadow-blue-200'
                    : 'bg-white text-munchezz-dark border-munchezz-lightgray hover:border-munchezz-blue/50 hover:bg-blue-50 hover:shadow-md'
                }
      `}
        >
            {icon && <img src={icon} alt="" className="w-5 h-5 object-contain" />}
            <span className="font-semibold text-sm">{name}</span>
        </button>
    );
};
