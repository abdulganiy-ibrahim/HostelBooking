export type UserRole = "student" | "admin";

export interface AuthUser {
    id: string;
    username: string;
    email: string;
    role: UserRole;
}

/** Exactly what GET /auth/me returns from the backend */
export interface UserDto {
    id: string;
    userName: string;
    email: string;
    role: string;
    createdAt: string;
}