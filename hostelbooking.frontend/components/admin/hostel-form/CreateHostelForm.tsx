"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { LinkButton } from "@/components/ui/LinkButton";
import { ROUTES } from "@/constants/routes";
import { usePageTransition } from "@/hooks/usePageTransition";
import { applyApiError } from "@/lib/forms/apply-api-error";
import { getHostelFormDefaults } from "@/lib/hostel/form-defaults";
import { createHostelSchema, type CreateHostelValues } from "@/lib/validations/hostel";
import { hostelService } from "@/services/hostel.service";
import { BlocksSection } from "./BlocksSection";
import { HostelInfoSection } from "./HostelInfoSection";

export function CreateHostelForm() {
    const { navigate, isNavigating } = usePageTransition();
    const [serverError, setServerError] = useState<string | null>(null);

    const methods = useForm<CreateHostelValues>({
        resolver: zodResolver(createHostelSchema),
        mode: "onTouched",
        defaultValues: getHostelFormDefaults(),
    });

    const {
        handleSubmit,
        setError,
        formState: { isSubmitting },
    } = methods;

    const onSubmit = handleSubmit(async (values) => {
        setServerError(null);

        try {
            await hostelService.create(values);
            toast.success("Hostel created", { description: `${values.name} has been added.` });
            navigate(ROUTES.adminHostels);
        } catch (error) {
            const message = applyApiError(error, setError);
            setServerError(message);
            // The form is long, so a toast makes sure the failure is seen wherever the admin is scrolled to
            toast.error(message ?? "Please check the highlighted fields.");
        }
    });

    return (
        <FormProvider {...methods}>
            <form onSubmit={onSubmit} noValidate className="space-y-6">
                <FormAlert message={serverError} />

                <HostelInfoSection />
                <BlocksSection />

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <LinkButton href={ROUTES.adminHostels} variant="ghost" size="lg">
                        Cancel
                    </LinkButton>
                    <Button
                        type="submit"
                        size="lg"
                        isLoading={isSubmitting || isNavigating}
                        loadingText="Creating hostel…"
                        className="sm:min-w-48"
                    >
                        Create hostel
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
}