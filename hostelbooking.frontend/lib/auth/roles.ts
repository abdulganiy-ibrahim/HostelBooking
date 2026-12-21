import type { AuthUser } from "@/types/auth";

export const isAdmin = (user: Pick<AuthUser, "role">) => String(user.role).toLowerCase() === "admin";