import Link from "next/link";
import type { ComponentProps } from "react";
import { getButtonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

type LinkButtonProps = ComponentProps<typeof Link> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
};

export function LinkButton({ variant, size, className, ...props }: LinkButtonProps) {
    return <Link className={getButtonClasses({ variant, size, className })} {...props} />;
}