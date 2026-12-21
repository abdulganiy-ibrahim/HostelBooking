import { Loader2 } from "lucide-react";
import type { ComponentProps } from "react";
import { getButtonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonProps extends ComponentProps<"button"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    loadingText?: string;
}

export function Button({
    variant,
    size,
    isLoading = false,
    loadingText,
    disabled,
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            disabled={disabled || isLoading}
            aria-busy={isLoading}
            className={getButtonClasses({
                variant,
                size,
                className: `disabled:pointer-events-none disabled:opacity-70 ${className ?? ""}`,
            })}
            {...props}
        >
            {isLoading && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {isLoading ? (loadingText ?? children) : children}
        </button>
    );
}