import { Reveal } from "@/components/ui/Reveal";
import { FeatureCard } from "./FeatureCard";
import type { FeaturesContent } from "@/types/homepage";

export function FeaturesSection({ content }: { content: FeaturesContent }) {
    return (
        <section id="features" className="scroll-mt-16 bg-surface/60 py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold sm:text-4xl">{content.heading}</h2>
                        <p className="mt-3 text-muted">{content.subheading}</p>
                    </div>
                </Reveal>

                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {content.items.map((feature, i) => (
                        <Reveal key={feature.id} delay={i * 100} className="h-full">
                            <FeatureCard feature={feature} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}