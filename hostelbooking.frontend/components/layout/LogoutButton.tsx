"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { NavigationOverlay } from "@/components/ui/NavigationOverlay";
import { ROUTES } from "@/constants/routes";
import { usePageTransition } from "@/hooks/usePageTransition";
import { ApiError } from "@/lib/api/errors";
import { authService } from "@/services/auth.service";

export function LogoutButton({ iconOnly = false }: { iconOnly?: boolean }) {
    const { navigate, isNavigating } = usePageTransition();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await authService.logout();
            toast.success("You've been signed out.");
            navigate(ROUTES.signIn, { refresh: true });
        } catch (error) {
            toast.error(error instanceof ApiError ? error.message : "Couldn't sign you out. Try again.");
            setIsLoggingOut(false);
        }
    };

    return (
        <>
            <Button
                variant="ghost"
                size={iconOnly ? "icon" : "sm"}
                onClick={handleLogout}
                disabled={isLoggingOut || isNavigating}
                aria-label="Sign out"
                className={iconOnly ? "" : "w-full justify-start"}
            >
                <LogOut className="size-4" aria-hidden />
                {!iconOnly && "Sign out"}
            </Button>
            {isNavigating && <NavigationOverlay />}
        </>
    );
}