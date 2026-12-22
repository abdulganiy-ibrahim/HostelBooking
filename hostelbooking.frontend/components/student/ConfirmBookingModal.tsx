"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { Modal } from "@/components/ui/Modal";
import { ROUTES } from "@/constants/routes";
import { usePageTransition } from "@/hooks/usePageTransition";
import { ApiError } from "@/lib/api/errors";
import { formatCurrency } from "@/lib/utils/format";
import { bookingService } from "@/services/booking.service";
import type { RoomSelection } from "@/types/hostel";

interface ConfirmBookingModalProps {
    open: boolean;
    onClose: () => void;
    hostelName: string;
    selection: RoomSelection | null;
}

export function ConfirmBookingModal({ open, onClose, hostelName, selection }: ConfirmBookingModalProps) {
    const router = useRouter();
    const { navigate, isNavigating } = usePageTransition();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const busy = isSubmitting || isNavigating;

    const handleClose = () => {
        setError(null);
        onClose();
    };

    const confirm = async () => {
        if (!selection) return;

        setIsSubmitting(true);
        setError(null);

        try {
            await bookingService.create(selection.room.id);
            toast.success("Room booked!", {
                description: `${selection.room.name} in ${selection.block.name}, ${hostelName}.`,
            });
            navigate(ROUTES.myBookings, { refresh: true });
        } catch (e) {
            setError(e instanceof ApiError ? e.message : "Something went wrong. Please try again.");
            // Someone else may have taken the last room: reload so the availability shown is up to date
            if (e instanceof ApiError && e.status === 409) router.refresh();
        } finally {
            setIsSubmitting(false);
        }
    };

    const rows = selection
        ? [
            { label: "Hostel", value: hostelName },
            { label: "Block", value: selection.block.name },
            { label: "Room type", value: selection.room.name },
            { label: "Price", value: formatCurrency(selection.room.price) },
        ]
        : [];

    return (
        <Modal
            open={open}
            onClose={handleClose}
            dismissible={!busy}
            title="Confirm your booking"
            description="Check the details below before you book."
        >
            <div className="space-y-5">
                <FormAlert message={error} />

                <dl className="divide-y divide-border rounded-xl border border-border bg-surface/50 text-sm">
                    {rows.map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3">
                            <dt className="text-muted">{row.label}</dt>
                            <dd className="text-right font-semibold">{row.value}</dd>
                        </div>
                    ))}
                </dl>

                <p className="text-xs text-muted">You can see this booking at any time under My bookings.</p>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button variant="ghost" size="lg" onClick={handleClose} disabled={busy}>
                        Cancel
                    </Button>
                    <Button size="lg" onClick={confirm} isLoading={busy} loadingText="Booking…">
                        Confirm booking
                    </Button>
                </div>
            </div>
        </Modal>
    );
}