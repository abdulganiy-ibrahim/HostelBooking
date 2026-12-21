import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { isAdmin } from "@/lib/auth/roles";
import { AdminShell } from "./AdminShell";

export async function AdminGuard({ children }: { children: ReactNode }) {
    const user = await getCurrentUser();

    if (!user) redirect(ROUTES.signIn); // not authenticated
    if (!isAdmin(user)) redirect(ROUTES.home); // authenticated, wrong role

    return <AdminShell user={user}>{children}</AdminShell>;
}