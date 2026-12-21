import { z } from "zod";

const email = z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address"));

export const signUpSchema = z.object({
    username: z
        .string()
        .trim()
        .min(1, "Username is required")
        .min(3, "Username must be at least 3 characters")
        .max(20, "Username must be 20 characters or fewer")
        .regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers and underscores"),
    email,
    password: z
        .string()
        .min(1, "Password is required")
        .min(8, "Use at least 8 characters")
        .regex(/[A-Za-z]/, "Include at least one letter")
        .regex(/\d/, "Include at least one number"),
});

export const signInSchema = z.object({
    email,
    password: z.string().min(1, "Password is required"),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
export type SignInValues = z.infer<typeof signInSchema>;