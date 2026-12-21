import { LinkButton } from "@/components/ui/LinkButton";
import { Logo } from "@/components/ui/Logo";
import type { Cta } from "@/types/homepage";

export function Navbar({ signIn }: { signIn: Cta }) {
    return (
        <header className="sticky top-0 z-40 border-b border-border/60 bg-white/80 backdrop-blur-md">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
                <Logo />
                <LinkButton href={signIn.href} variant="ghost" className="px-4 py-2">
                    {signIn.label}
                </LinkButton>
            </nav>
        </header>
    );
}