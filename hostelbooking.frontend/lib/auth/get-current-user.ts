import { cache } from "react";
import { ApiError } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/server";
import { mapUserDto } from "@/lib/auth/map-user";
import type { AuthUser, UserDto } from "@/types/auth";

/** Returns the signed-in user, or null if there's no valid session. Cached per request. */
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
    try {
        return mapUserDto(await serverFetch<UserDto>("/auth/me"));
    } catch (error) {
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) return null;
        throw error; // server down etc. shows the error page instead of a misleading redirect
    }
});