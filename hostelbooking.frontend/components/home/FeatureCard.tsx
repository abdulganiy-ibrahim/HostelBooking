import type { Feature } from "@/types/homepage";

export function FeatureCard({ feature }: { feature: Feature }) {
    const Icon = feature.icon;

    return (
        <article className="group h-full rounded-2xl border border-border bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
            <div className="mb-5 flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                </span>
                <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-medium text-ink-600">
                    {feature.audience}
                </span>
            </div>

            <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
        </article>
    );
}