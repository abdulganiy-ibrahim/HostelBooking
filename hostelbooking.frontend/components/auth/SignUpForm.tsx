"use client";

import { useState } from "react";
import Link from "next/link";
import { NavigationOverlay } from "@/components/ui/NavigationOverlay";
import { usePageTransition } from "@/hooks/usePageTransition";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, UserRound, UserRoundPlus } from "lucide-react";
import { toast } from "sonner";

import { AuthCard } from "./AuthCard";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { ROUTES } from "@/constants/routes";
import { applyApiError } from "@/lib/forms/apply-api-error";
import { signUpSchema, type SignUpValues } from "@/lib/validations/auth";
import { authService } from "@/services/auth.service";

export function SignUpForm() {
    const { navigate, isNavigating } = usePageTransition();
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<SignUpValues>({
        resolver: zodResolver(signUpSchema),
        mode: "onTouched", // validate after the field is left, then live as they fix it
        defaultValues: { username: "", email: "", password: "" },
    });

    const onSubmit = handleSubmit(async (values) => {
        setServerError(null);

        try {
            await authService.register(values);
            toast.success("Account created", { description: "You can now sign in." });
            navigate(ROUTES.signIn);
        } catch (error) {
            setServerError(applyApiError(error, setError));
        }
    });

    return (
        <>
            <AuthCard
                icon={UserRoundPlus}
                title="Register"
                description="Create your account to start booking your room."
                footer={
                    <>
                        Already have an account?{" "}
                        <Link href={ROUTES.signIn} className="font-semibold text-primary hover:text-primary-hover">
                            Sign in
                        </Link>
                    </>
                }
            >
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                    <FormAlert message={serverError} />

                    <TextField
                        label="Username"
                        icon={UserRound}
                        placeholder="e.g. amina_k"
                        autoComplete="username"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        error={errors.username?.message}
                        {...register("username")}
                    />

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
                        placeholder="Create a password"
                        autoComplete="new-password"
                        hint="At least 8 characters, with a letter and a number."
                        required
                        error={errors.password?.message}
                        {...register("password")}
                    />

                    <Button
                        type="submit"
                        isLoading={isSubmitting || isNavigating}
                        loadingText="Creating account..."
                        className="w-full py-3.5 cursor-pointer"
                    >
                        Register
                    </Button>
                </form>
            </AuthCard>

            {isNavigating && <NavigationOverlay />}
        </>
    );
}