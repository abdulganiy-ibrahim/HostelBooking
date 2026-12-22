import type { AuthUser, UserDto, UserRole } from "@/types/auth";

/** Converts the backend's user shape into the one the UI uses ("Admin" becomes "admin"). */
export function mapUserDto(dto: UserDto): AuthUser {
    return {
        id: dto.id,
        username: dto.userName,
        email: dto.email,
        role: dto.role.toLowerCase() as UserRole,
    };
}