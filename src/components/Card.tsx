"use client";

import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    gradient?: boolean;
}

export function Card({ children, className = "", gradient = false }: CardProps) {
    const baseClasses = "p-6 rounded-2xl border transition-all duration-300";
    const standardClasses = "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:-translate-y-1";
    const gradientClasses = "bg-gradient-to-br from-primary to-blue-700 text-white border-none shadow-lg";

    return (
        <div className={`${baseClasses} ${gradient ? gradientClasses : standardClasses} ${className}`}>
            {children}
        </div>
    );
}
