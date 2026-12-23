import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ROUTES } from "@/constants/routes";
import { studentNavItems } from "@/data/student-nav";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { isAdmin } from "@/lib/auth/roles";

export async function StudentGuard({ children }: { children: ReactNode }) {
    const user = await getCurrentUser();

    if (!user) redirect(ROUTES.signIn);
    if (isAdmin(user)) redirect(ROUTES.admin); // admins have their own dashboard

    return (
        <DashboardShell user={user} navItems={studentNavItems} label="Student">
            {children}
        </DashboardShell>
    );
}