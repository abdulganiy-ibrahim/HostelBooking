import { cookies } from "next/headers";
import { API_BASE_URL } from "./config";
import { ApiError } from "./errors";

/** Server-side GET that forwards the visitor's cookies, so the backend knows who is asking. */
export async function serverFetch<T>(path: string): Promise<T> {
    const cookieStore = await cookies();
    let response: Response;

    try {
        response = await fetch(`${API_BASE_URL}${path}`, {
            headers: { cookie: cookieStore.toString() },
            cache: "no-store",
        });
    } catch {
        throw new ApiError("We couldn't reach the server.", 0);
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new ApiError(data?.message ?? "Request failed.", response.status, data?.errors);
    }

    return data as T;
}