import React from 'react';

interface TableWrapperProps {
    children: React.ReactNode;
    className?: string;
}

export const TableWrapper: React.FC<TableWrapperProps> = ({ children, className = '' }) => {
    return (
        <div className={`overflow-x-auto -mx-6 sm:mx-0 ${className}`}>
            <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden border border-slate-200 sm:rounded-lg">
                    {children}
                </div>
            </div>
        </div>
    );
};
