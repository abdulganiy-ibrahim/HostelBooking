import { cacheLife } from "next/cache";

export async function Footer({ siteName }: { siteName: string }) {
    "use cache";
    cacheLife("days");

    return (
        <footer className="border-t border-border py-8 text-center text-sm text-muted">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
        </footer>
    );
}