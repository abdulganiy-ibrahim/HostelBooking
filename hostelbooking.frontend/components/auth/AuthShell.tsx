import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Footer } from "@/components/home/Footer";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";

export function AuthShell({ children }: { children: ReactNode }) {
    return (
        <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-surface/40">
            {/* Background: fills the empty space so wide screens never feel bare */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(var(--color-brand-200)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                <div className="absolute -top-24 -left-24 size-72 animate-drift rounded-full bg-brand-300/40 blur-3xl md:size-96" />
                <div className="absolute -right-24 -bottom-24 size-72 animate-drift rounded-full bg-brand-500/20 blur-3xl [animation-delay:-7s] md:size-96" />
            </div>

            <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
                <Logo />
                <Link
                    href={ROUTES.home}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary"
                >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back to home
                </Link>
            </header>

            <main className="flex flex-1 items-center justify-center px-5 py-8 md:py-12">
                <div className="w-full max-w-md">{children}</div>
            </main>

            <Footer siteName={siteConfig.name} />
        </div>
    );
}