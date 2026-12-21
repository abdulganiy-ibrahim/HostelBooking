"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Banknote, Building2 } from "lucide-react";
import { FormSection } from "@/components/admin/FormSection";
import { MediaUpload } from "@/components/ui/MediaUpload";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { CreateHostelValues } from "@/lib/validations/hostel";

export function HostelInfoSection() {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CreateHostelValues>();

    return (
        <FormSection step={1} title="Hostel information" description="The basics students will see first.">
            <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                    label="Hostel name"
                    icon={Building2}
                    placeholder="e.g. Amina Hall"
                    autoComplete="off"
                    error={errors.name?.message}
                    {...register("name")}
                />
                <TextField
                    label="Price (₦)"
                    icon={Banknote}
                    inputMode="decimal"
                    placeholder="e.g. 150000"
                    autoComplete="off"
                    error={errors.price?.message}
                    {...register("price")}
                />
            </div>

            <TextAreaField
                label="Description"
                rows={4}
                placeholder="Tell students what makes this hostel a good choice…"
                error={errors.description?.message}
                {...register("description")}
            />

            <Controller
                control={control}
                name="media"
                render={({ field, fieldState }) => (
                    <MediaUpload
                        label="Image or video (optional)"
                        value={field.value}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                    />
                )}
            />
        </FormSection>
    );
}