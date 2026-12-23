import { Info } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { ROUTES } from "@/constants/routes";
import type { Booking } from "@/types/booking";

export function ExistingBookingNotice({ booking }: { booking: Booking }) {
  return (
    <div
      role="status"
      className="mt-6 flex flex-col gap-4 rounded-2xl border border-brand-200 bg-primary-soft p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <p className="text-sm text-brand-900">
          You&apos;ve already booked <strong>{booking.roomType}</strong> in {booking.blockName},{" "}
          {booking.hostelName}. Each student can book one room.
        </p>
      </div>
      <LinkButton href={ROUTES.myBookings} variant="outline" size="sm" className="shrink-0">
        View my booking
      </LinkButton>
    </div>
  );
}