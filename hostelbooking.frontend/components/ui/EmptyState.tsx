import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    children?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, children }: EmptyStateProps) {
    return (
        <div className="grid place-items-center rounded-3xl border border-dashed border-brand-200 bg-white px-6 py-14 text-center">
            <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
                <Icon className="size-7" aria-hidden />
            </span>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-1.5 max-w-sm text-sm text-muted">{description}</p>
            {children && <div className="mt-6">{children}</div>}
        </div>
    );
}