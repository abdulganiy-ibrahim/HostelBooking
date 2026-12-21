import { Suspense, type ReactNode } from "react";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { PageLoader } from "@/components/ui/PageLoader";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<PageLoader />}>
            <AdminGuard>{children}</AdminGuard>
        </Suspense>
    );
}