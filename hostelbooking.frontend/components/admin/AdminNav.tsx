"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavItems } from "@/data/admin-nav";
import type { NavItem } from "@/types/navigation";

export function AdminNav({ variant }: { variant: "sidebar" | "tabs" }) {
    const pathname = usePathname();
    const isActive = (item: NavItem) =>
        item.exact ? pathname === item.href : pathname.startsWith(item.href);

    if (variant === "tabs") {
        return (
            <ul className="grid grid-cols-3">
                {adminNavItems.map((item) => {
                    const active = isActive(item);
                    const Icon = item.icon;
                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`flex flex-col items-center gap-1 px-2 py-2.5 text-[11px] font-semibold transition ${active ? "text-primary" : "text-ink-500 hover:text-ink-800"
                                    }`}
                            >
                                <span
                                    className={`grid h-7 w-12 place-items-center rounded-full transition ${active ? "bg-primary-soft" : ""
                                        }`}
                                >
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        );
    }

    return (
        <ul className="space-y-1 px-3">
            {adminNavItems.map((item) => {
                const active = isActive(item);
                const Icon = item.icon;
                return (
                    <li key={item.href}>
                        <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active
                                    ? "bg-primary-soft text-primary"
                                    : "text-ink-600 hover:bg-ink-50 hover:text-foreground"
                                }`}
                        >
                            <Icon className="size-5" aria-hidden />
                            {item.label}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}