"use client";

import { useFormContext } from "react-hook-form";
import { Banknote, BedDouble, Hash, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import type { CreateHostelValues } from "@/lib/validations/hostel";

interface RoomTypeFieldsProps {
    blockIndex: number;
    index: number;
    canRemove: boolean;
    onRemove: () => void;
}

export function RoomTypeFields({ blockIndex, index, canRemove, onRemove }: RoomTypeFieldsProps) {
    const {
        register,
        formState: { errors },
    } = useFormContext<CreateHostelValues>();

    const fieldErrors = errors.blocks?.[blockIndex]?.roomTypes?.[index];
    const prefix = `blocks.${blockIndex}.roomTypes.${index}` as const;

    return (
        <div className="rounded-xl border border-border bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-muted uppercase">
                    Room type {index + 1}
                </span>
                {canRemove && (
                    <Button
                        type="button"
                        variant="danger"
                        size="icon"
                        onClick={onRemove}
                        aria-label={`Remove room type ${index + 1}`}
                        className="-my-2 -mr-2"
                    >
                        <Trash2 className="size-4" />
                    </Button>
                )}
            </div>

            <div className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr]">
                <TextField
                    label="Room type"
                    icon={BedDouble}
                    placeholder="e.g. 2 in a room"
                    autoComplete="off"
                    error={fieldErrors?.name?.message}
                    {...register(`${prefix}.name`)}
                />
                <TextField
                    label="Rooms in block"
                    icon={Hash}
                    inputMode="numeric"
                    placeholder="e.g. 20"
                    autoComplete="off"
                    error={fieldErrors?.totalRooms?.message}
                    {...register(`${prefix}.totalRooms`)}
                />
                <TextField
                    label="Price (₦)"
                    icon={Banknote}
                    inputMode="decimal"
                    placeholder="e.g. 120000"
                    autoComplete="off"
                    error={fieldErrors?.price?.message}
                    {...register(`${prefix}.price`)}
                />
            </div>
        </div>
    );
}