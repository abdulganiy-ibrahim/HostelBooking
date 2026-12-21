import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/lib/api/errors";

/**
 * Puts a failed API call onto the form: field errors show under their inputs.
 * Anything else is returned as a general message for the form-level alert.
 */
export function applyApiError<T extends FieldValues>(
    error: unknown,
    setError: UseFormSetError<T>
): string | null {
    if (!(error instanceof ApiError)) return "Something went wrong. Please try again.";

    const entries = Object.entries(error.fieldErrors ?? {});
    if (entries.length > 0) {
        entries.forEach(([field, message]) => setError(field as Path<T>, { type: "server", message }));
        return null;
    }

    return error.message;
}