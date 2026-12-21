import { CircleAlert } from "lucide-react";

export function FormAlert({ message }: { message?: string | null }) {
    if (!message) return null;

    return (
        <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-danger-500/30 bg-danger-50 p-3.5 text-sm text-danger-700"
        >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p>{message}</p>
        </div>
    );
}