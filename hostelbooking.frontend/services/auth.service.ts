import { apiFetch } from "@/lib/api/client";
import { mapUserDto } from "@/lib/auth/map-user";
import type { SignInValues, SignUpValues } from "@/lib/validations/auth";
import type { AuthUser, UserDto } from "@/types/auth";

async function getMe(): Promise<AuthUser> {
    return mapUserDto(await apiFetch<UserDto>("/auth/me"));
}

export const authService = {
    register: (values: SignUpValues) =>
        apiFetch<void>("/auth/register", { method: "POST", body: values }),

    // Login only sets the session cookie (empty body), so load the user right after
    login: async (values: SignInValues): Promise<AuthUser> => {
        await apiFetch<void>("/auth/login", { method: "POST", body: values });
        return getMe();
    },

    logout: () => apiFetch<void>("/auth/logout", { method: "POST" }),

    getMe,
};