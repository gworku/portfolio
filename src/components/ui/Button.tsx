import { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    children: ReactNode;
}

export function Button({
    className,
    variant = "primary",
    children,
    ...props
}: ButtonProps) {
    const baseStyles = "px-8 py-4 font-bold rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-brand-primary text-brand-dark hover:bg-teal-400 shadow-lg shadow-teal-500/20",
        outline: "border border-brand-secondary text-brand-secondary hover:border-white hover:text-white",
        ghost: "text-brand-secondary hover:text-white hover:bg-white/5",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
}
