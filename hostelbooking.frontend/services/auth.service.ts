import { apiFetch } from "@/lib/api/client";
import type { SignInValues, SignUpValues } from "@/lib/validations/auth";
import type { AuthResponse } from "@/types/auth";

export const authService = {
    register: (values: SignUpValues) =>
        apiFetch<AuthResponse>("/auth/register", { method: "POST", body: values }),

    login: (values: SignInValues) =>
        apiFetch<AuthResponse>("/auth/login", { method: "POST", body: values }),

    logout: () => apiFetch<void>("/auth/logout", { method: "POST" }),
};