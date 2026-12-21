import { useId, type ComponentProps, type ReactNode } from "react";
import { CircleAlert, type LucideIcon } from "lucide-react";

interface TextFieldProps extends ComponentProps<"input"> {
    label: string;
    error?: string;
    hint?: string;
    icon?: LucideIcon;
    endAdornment?: ReactNode;
}

export function TextField({
    label,
    error,
    hint,
    icon: Icon,
    endAdornment,
    id,
    className = "",
    ...inputProps
}: TextFieldProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;

    return (
        <div>
            <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink-800">
                {label}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon
                        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-400"
                        aria-hidden
                    />
                )}

                <input
                    id={inputId}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error || hint ? messageId : undefined}
                    className={`h-12 w-full rounded-xl border bg-white text-base text-foreground outline-hidden transition placeholder:text-ink-400 focus:ring-4 ${Icon ? "pl-12" : "pl-4"
                        } ${endAdornment ? "pr-12" : "pr-4"} ${error
                            ? "border-danger-500 focus:ring-danger-500/15"
                            : "border-border hover:border-ink-300 focus:border-brand-500 focus:ring-brand-100"
                        } ${className}`}
                    {...inputProps}
                />

                {endAdornment && (
                    <div className="absolute inset-y-0 right-2 flex items-center">{endAdornment}</div>
                )}
            </div>

            {error ? (
                <p id={messageId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-danger-700">
                    <CircleAlert className="size-4 shrink-0" aria-hidden />
                    {error}
                </p>
            ) : hint ? (
                <p id={messageId} className="mt-1.5 text-sm text-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}