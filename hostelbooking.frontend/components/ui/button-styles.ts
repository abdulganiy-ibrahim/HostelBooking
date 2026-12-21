export type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-95";

const sizes: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-7 py-3.5 text-sm",
    icon: "size-10",
};

const variants: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white shadow-soft hover:bg-primary-hover hover:shadow-lift",
    outline: "border border-brand-300 text-primary hover:bg-primary-soft",
    ghost: "text-foreground hover:bg-primary-soft hover:text-primary",
    danger: "text-danger-700 hover:bg-danger-50",
};

interface ButtonClassOptions {
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
}

export function getButtonClasses({ variant = "primary", size = "md", className = "" }: ButtonClassOptions = {}) {
    return `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();
}