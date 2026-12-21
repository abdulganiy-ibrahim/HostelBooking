export type UserRole = "Student" | "Admin";

export interface AuthUser {
    id: string;
    username: string;
    email: string;
    role: UserRole;
}

export interface AuthResponse {
    user: AuthUser;
}