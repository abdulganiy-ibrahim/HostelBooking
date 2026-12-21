import { API_BASE_URL } from "./config";
import { ApiError } from "./errors";

interface RequestOptions {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
}

export async function apiFetch<T>(path: string, { method = "GET", body }: RequestOptions = {}): Promise<T> {
    const isFormData = body instanceof FormData;
    let response: Response;

    try {
        response = await fetch(`${API_BASE_URL}${path}`, {
            method,
            // For FormData the browser sets the multipart header (with its boundary) itself
            headers: body && !isFormData ? { "Content-Type": "application/json" } : undefined,
            body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
            credentials: "include",
        });
    } catch {
        throw new ApiError("We couldn't reach the server. Check your connection and try again.", 0);
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new ApiError(
            data?.message ?? "Something went wrong. Please try again.",
            response.status,
            data?.errors
        );
    }

    return data as T;
}