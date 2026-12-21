import Link from "next/link";
import { KeyRound } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";

export function Logo() {
    return (
        <Link href={ROUTES.home} className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
                <KeyRound className="size-5" aria-hidden />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">{siteConfig.name}</span>
        </Link>
    );
}