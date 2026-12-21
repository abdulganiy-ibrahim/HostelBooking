import type { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    description: string;
    action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-8">
            <div>
                <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
                <p className="mt-1.5 text-sm text-muted">{description}</p>
            </div>
            {action}
        </div>
    );
}