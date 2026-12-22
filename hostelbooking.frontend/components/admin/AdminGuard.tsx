import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ROUTES } from "@/constants/routes";
import { adminNavItems } from "@/data/admin-nav";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { isAdmin } from "@/lib/auth/roles";

export async function AdminGuard({ children }: { children: ReactNode }) {
    const user = await getCurrentUser();

    if (!user) redirect(ROUTES.signIn);
    if (!isAdmin(user)) redirect(ROUTES.home);

    return (
        <DashboardShell user={user} navItems={adminNavItems} label="Admin">
            {children}
        </DashboardShell>
    );
}