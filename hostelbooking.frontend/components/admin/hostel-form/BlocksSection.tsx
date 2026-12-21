"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus } from "lucide-react";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/Button";
import { createEmptyBlock } from "@/lib/hostel/form-defaults";
import type { CreateHostelValues } from "@/lib/validations/hostel";
import { BlockFields } from "./BlockFields";

export function BlocksSection() {
    const { control } = useFormContext<CreateHostelValues>();
    const { fields, append, remove } = useFieldArray({ control, name: "blocks" });

    return (
        <FormSection
            step={2}
            title="Block information"
            description="Group rooms into blocks, then add the room types available in each one."
        >
            <div className="space-y-5">
                {fields.map((field, index) => (
                    <BlockFields
                        key={field.id}
                        index={index}
                        canRemove={fields.length > 1}
                        onRemove={() => remove(index)}
                    />
                ))}
            </div>

            <Button
                type="button"
                variant="outline"
                onClick={() => append(createEmptyBlock())}
                className="w-full border-dashed"
            >
                <Plus className="size-4" aria-hidden />
                Add block
            </Button>
        </FormSection>
    );
}