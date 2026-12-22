import { ApiError } from "./errors";

const DEFAULT_MESSAGES: Record<number, string> = {
    400: "Please check your details and try again.",
    401: "You're not signed in, or your session has expired.",
    403: "You don't have permission to do that.",
    404: "We couldn't find what you were looking for.",
    409: "That already exists.",
    429: "Too many attempts. Please wait a moment and try again.",
};

// ASP.NET Identity error codes that belong to a specific form field
const IDENTITY_FIELDS: Record<string, string> = {
    DuplicateEmail: "email",
    InvalidEmail: "email",
    DuplicateUserName: "username",
    InvalidUserName: "username",
};

function firstString(value: unknown): string | undefined {
    if (typeof value === "string") return value;
    if (Array.isArray(value) && typeof value[0] === "string") return value[0];
    return undefined;
}

/** "UserName" and "Email" from ASP.NET become the form's lowercase field names. */
function toFieldName(key: string) {
    return /[.[]/.test(key) ? key : key.toLowerCase();
}

export function buildApiError(status: number, data: unknown): ApiError {
    const fallback =
        DEFAULT_MESSAGES[status] ??
        (status >= 500
            ? "The server ran into a problem. Please try again shortly."
            : "Something went wrong. Please try again.");

    // 1. Identity errors: [{ code, description }, ...]
    if (Array.isArray(data)) {
        const fieldErrors: Record<string, string> = {};
        let general: string | undefined;

        for (const item of data) {
            const code = typeof item?.code === "string" ? item.code : "";
            const description = typeof item?.description === "string" ? item.description : "";
            if (!description) continue;

            const field = IDENTITY_FIELDS[code] ?? (code.startsWith("Password") ? "password" : undefined);
            if (field) fieldErrors[field] ??= description;
            else general ??= description;
        }

        const hasFieldErrors = Object.keys(fieldErrors).length > 0;
        return new ApiError(general ?? fallback, status, hasFieldErrors ? fieldErrors : undefined);
    }

    if (data && typeof data === "object") {
        const body = data as { message?: unknown; errors?: unknown };

        // 2. Validation errors: { errors: { Field: ["message"] } }
        if (body.errors && typeof body.errors === "object" && !Array.isArray(body.errors)) {
            const fieldErrors: Record<string, string> = {};
            for (const [key, value] of Object.entries(body.errors)) {
                const message = firstString(value);
                if (message) fieldErrors[toFieldName(key)] = message;
            }
            if (Object.keys(fieldErrors).length > 0) {
                return new ApiError(firstString(body.message) ?? fallback, status, fieldErrors);
            }
        }

        // 3. Plain message: { message: "..." }
        const message = firstString(body.message);
        if (message) return new ApiError(message, status);
    }

    return new ApiError(fallback, status);
}