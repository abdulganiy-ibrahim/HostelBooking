"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Layers, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import { createEmptyRoomType } from "@/lib/hostel/form-defaults";
import type { CreateHostelValues } from "@/lib/validations/hostel";
import { RoomTypeFields } from "./RoomTypeFields";

interface BlockFieldsProps {
    index: number;
    canRemove: boolean;
    onRemove: () => void;
}

export function BlockFields({ index, canRemove, onRemove }: BlockFieldsProps) {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CreateHostelValues>();

    const { fields, append, remove } = useFieldArray({ control, name: `blocks.${index}.roomTypes` });
    const blockErrors = errors.blocks?.[index];

    return (
        <div className="rounded-2xl border border-border bg-surface/50 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold">Block {index + 1}</h3>
                {canRemove && (
                    <Button type="button" variant="danger" size="sm" onClick={onRemove}>
                        <Trash2 className="size-4" aria-hidden />
                        Remove block
                    </Button>
                )}
            </div>

            <div className="space-y-5">
                <TextField
                    label="Block name"
                    icon={Layers}
                    placeholder="e.g. Block A"
                    autoComplete="off"
                    error={blockErrors?.name?.message}
                    {...register(`blocks.${index}.name`)}
                />

                <TextAreaField
                    label="Description (optional)"
                    rows={2}
                    placeholder="Anything students should know about this block"
                    error={blockErrors?.description?.message}
                    {...register(`blocks.${index}.description`)}
                />

                <div>
                    <p className="mb-3 text-sm font-medium text-ink-800">Room types</p>
                    <div className="space-y-3">
                        {fields.map((field, roomIndex) => (
                            <RoomTypeFields
                                key={field.id}
                                blockIndex={index}
                                index={roomIndex}
                                canRemove={fields.length > 1}
                                onRemove={() => remove(roomIndex)}
                            />
                        ))}
                    </div>

                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => append(createEmptyRoomType())}
                        className="mt-3"
                    >
                        <Plus className="size-4" aria-hidden />
                        Add room type
                    </Button>
                </div>
            </div>
        </div>
    );
}