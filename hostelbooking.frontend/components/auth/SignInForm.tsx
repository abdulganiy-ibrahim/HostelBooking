"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn, Mail } from "lucide-react";
import { toast } from "sonner";

import { AuthCard } from "./AuthCard";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { NavigationOverlay } from "@/components/ui/NavigationOverlay";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { ROUTES } from "@/constants/routes";
import { usePageTransition } from "@/hooks/usePageTransition";
import { applyApiError } from "@/lib/forms/apply-api-error";
import { signInSchema, type SignInValues } from "@/lib/validations/auth";
import { authService } from "@/services/auth.service";
import { isAdmin } from "@/lib/auth/roles";

export function SignInForm() {
    const { navigate, isNavigating } = usePageTransition();
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<SignInValues>({
        resolver: zodResolver(signInSchema),
        mode: "onTouched",
        defaultValues: { email: "", password: "" },
    });

    const onSubmit = handleSubmit(async (values) => {
        setServerError(null);

        try {
            const { user } = await authService.login(values);
            toast.success(`You're logged in. Welcome back, ${user.username}!`);
            navigate(isAdmin(user) ? ROUTES.admin : ROUTES.hostels, { refresh: true });
        } catch (error) {
            setServerError(applyApiError(error, setError));
        }
    });

    return (
        <>
            <AuthCard
                icon={LogIn}
                title="Welcome back"
                description="Sign in to browse hostels and manage your booking."
                footer={
                    <>
                        Don&apos;t have an account?{" "}
                        <Link href={ROUTES.signUp} className="font-semibold text-primary hover:text-primary-hover">
                            Sign up
                        </Link>
                    </>
                }
            >
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                    <FormAlert message={serverError} />

                    <TextField
                        label="Email"
                        type="email"
                        icon={Mail}
                        placeholder="you@example.com"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        error={errors.email?.message}
                        {...register("email")}
                    />

                    <PasswordField
                        label="Password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        error={errors.password?.message}
                        {...register("password")}
                    />

                    <Button
                        type="submit"
                        isLoading={isSubmitting || isNavigating}
                        loadingText="Signing in..."
                        className="w-full py-3.5 cursor-pointer"
                    >
                        Sign in
                    </Button>
                </form>
            </AuthCard>

            {isNavigating && <NavigationOverlay />}
        </>
    );
}