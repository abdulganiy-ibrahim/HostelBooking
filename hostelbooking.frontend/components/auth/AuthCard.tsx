import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface AuthCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    footer: ReactNode;
    children: ReactNode;
}

export function AuthCard({ icon: Icon, title, description, footer, children }: AuthCardProps) {
    return (
        <div className="animate-fade-up">
            <div className="rounded-3xl border border-border bg-white p-6 shadow-lift sm:p-8">
                <div className="mb-6 text-center sm:mb-8">
                    <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                        <Icon className="size-6" aria-hidden />
                    </span>
                    <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
                    <p className="mt-2 text-sm text-muted">{description}</p>
                </div>

                {children}
            </div>

            <p className="mt-6 text-center text-sm text-muted">{footer}</p>
        </div>
    );
}