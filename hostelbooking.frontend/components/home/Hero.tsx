import { ArrowRight, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { RoomPreviewStack } from "./RoomPreviewStack";
import type { HeroContent, PreviewRoom } from "@/types/homepage";

interface HeroProps {
    content: HeroContent;
    previewRooms: PreviewRoom[];
}

export function Hero({ content, previewRooms }: HeroProps) {
    return (
        <section className="relative isolate overflow-hidden">
            {/* Decorative background */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(var(--color-brand-200)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
                <div className="absolute -top-24 -left-20 size-72 animate-drift rounded-full bg-brand-300/40 blur-3xl md:size-96" />
                <div className="absolute top-48 -right-24 size-64 animate-drift rounded-full bg-brand-500/25 blur-3xl [animation-delay:-7s] md:size-96" />
            </div>

            <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 pb-20 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-10 lg:pt-24 lg:pb-32">
                {/* Text */}
                <div>
                    <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                        <Sparkles className="size-3.5" aria-hidden />
                        {content.badge}
                    </span>

                    <h1 className="mt-5 animate-fade-up text-4xl leading-[1.05] font-bold [animation-delay:100ms] sm:text-5xl lg:text-6xl">
                        {content.titleLead}{" "}
                        <span className="bg-linear-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                            {content.titleHighlight}
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:200ms] sm:text-lg">
                        {content.description}
                    </p>

                    <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row sm:items-center">
                        <LinkButton href={content.primaryCta.href} className="group">
                            {content.primaryCta.label}
                            <ArrowRight
                                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                                aria-hidden
                            />
                        </LinkButton>
                        <LinkButton href={content.secondaryCta.href} variant="ghost">
                            {content.secondaryCta.label}
                        </LinkButton>
                    </div>
                </div>

                {/* Visual */}
                <div className="animate-fade-up [animation-delay:400ms]">
                    <RoomPreviewStack rooms={previewRooms} />
                </div>
            </div>
        </section>
    );
}