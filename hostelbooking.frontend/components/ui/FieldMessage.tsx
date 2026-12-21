import { CircleAlert } from "lucide-react";

interface FieldMessageProps {
    id: string;
    error?: string;
    hint?: string;
}

export function FieldMessage({ id, error, hint }: FieldMessageProps) {
    if (error) {
        return (
            <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-danger-700">
                <CircleAlert className="size-4 shrink-0" aria-hidden />
                {error}
            </p>
        );
    }
    if (hint) {
        return (
            <p id={id} className="mt-1.5 text-sm text-muted">
                {hint}
            </p>
        );
    }
    return null;
}