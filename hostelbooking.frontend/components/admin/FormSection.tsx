import type { ReactNode } from "react";

interface FormSectionProps {
    step: number;
    title: string;
    description: string;
    children: ReactNode;
}

export function FormSection({ step, title, description, children }: FormSectionProps) {
    return (
        <section className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-8">
            <header className="mb-6 flex items-start gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                    {step}
                </span>
                <div>
                    <h2 className="text-lg font-bold sm:text-xl">{title}</h2>
                    <p className="mt-1 text-sm text-muted">{description}</p>
                </div>
            </header>
            <div className="space-y-5">{children}</div>
        </section>
    );
}