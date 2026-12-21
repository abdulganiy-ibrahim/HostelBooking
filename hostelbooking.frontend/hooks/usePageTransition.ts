"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

interface NavigateOptions {
    refresh?: boolean;
}

/**
 * Navigate from code and know when it's still in progress.
 * `isNavigating` stays true until the destination has actually rendered.
 */
export function usePageTransition() {
    const router = useRouter();
    const [isNavigating, startTransition] = useTransition();

    const navigate = (href: string, { refresh = false }: NavigateOptions = {}) => {
        startTransition(() => {
            router.push(href);
            if (refresh) router.refresh();
        });
    };

    return { navigate, isNavigating };
}