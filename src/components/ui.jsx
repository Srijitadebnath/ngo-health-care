import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Button = ({ children, className, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg',
        secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        outline: 'border-2 border-primary text-primary hover:bg-primary-50'
    };

    return (
        <button
            className={cn(
                'px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export const Input = ({ label, className, ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-semibold text-gray-700">{label}</label>}
            <input
                className={cn(
                    'px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all',
                    className
                )}
                {...props}
            />
        </div>
    );
};

export const Card = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                'bg-white rounded-xl shadow-sm border border-gray-100 p-6',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
