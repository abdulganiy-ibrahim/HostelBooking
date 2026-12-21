import { useId, type ComponentProps } from "react";
import { FieldMessage } from "./FieldMessage";

interface TextAreaFieldProps extends ComponentProps<"textarea"> {
    label: string;
    error?: string;
    hint?: string;
}

export function TextAreaField({ label, error, hint, id, className = "", ...props }: TextAreaFieldProps) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const messageId = `${fieldId}-message`;

    return (
        <div>
            <label htmlFor={fieldId} className="mb-1.5 block text-sm font-medium text-ink-800">
                {label}
            </label>
            <textarea
                id={fieldId}
                aria-invalid={error ? true : undefined}
                aria-describedby={error || hint ? messageId : undefined}
                className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-base text-foreground outline-hidden transition placeholder:text-ink-400 focus:ring-4 ${error
                        ? "border-danger-500 focus:ring-danger-500/15"
                        : "border-border hover:border-ink-300 focus:border-brand-500 focus:ring-brand-100"
                    } ${className}`}
                {...props}
            />
            <FieldMessage id={messageId} error={error} hint={hint} />
        </div>
    );
}