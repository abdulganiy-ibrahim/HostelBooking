import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import type { AuthUser } from "@/types/auth";
import type { NavItem } from "@/types/navigation";
import { DashboardNav } from "./DashboardNav";
import { LogoutButton } from "./LogoutButton";

interface DashboardShellProps {
    user: AuthUser;
    navItems: NavItem[];
    label: string; // accessible name for the navigation, e.g. "Admin"
    children: ReactNode;
}

export function DashboardShell({ user, navItems, label, children }: DashboardShellProps) {
    return (
        <div className="min-h-dvh flex-1 bg-surface/40 lg:pl-64">
            {/* Laptop: sidebar */}
            <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-border bg-white lg:flex">
                <div className="flex h-16 items-center px-6">
                    <Logo />
                </div>

                <nav aria-label={label} className="mt-4">
                    <DashboardNav items={navItems} variant="sidebar" />
                </nav>

                <div className="mt-auto space-y-2 border-t border-border p-4">
                    <div className="flex items-center gap-3 px-2">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                            {user.username.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">{user.username}</p>
                            <p className="truncate text-xs text-muted">{user.email}</p>
                        </div>
                    </div>
                    <LogoutButton />
                </div>
            </aside>

            {/* Phone and tablet: top bar */}
            <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/60 bg-white/80 px-5 backdrop-blur-md md:px-8 lg:hidden">
                <Logo />
                <LogoutButton iconOnly />
            </header>

            <main className="mx-auto w-full max-w-5xl px-5 py-6 pb-28 md:px-8 md:py-8 lg:pb-10">
                {children}
            </main>

            {/* Phone and tablet: bottom tab bar */}
            <nav
                aria-label={label}
                className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
            >
                <DashboardNav items={navItems} variant="tabs" />
            </nav>
        </div>
    );
}