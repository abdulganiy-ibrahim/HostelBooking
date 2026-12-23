import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { Booking } from "@/types/booking";
import { BookingStatusBadge } from "./BookingStatusBadge";

export function MyBookingCard({ booking }: { booking: Booking }) {
    return (
        <article className="rounded-2xl border border-border bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-semibold">{booking.hostelName}</h3>
                    <p className="text-sm text-muted">{booking.blockName}</p>
                </div>
                <BookingStatusBadge status={booking.status} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                <div className="col-span-2">
                    <dt className="text-xs text-muted">Room</dt>
                    <dd className="font-medium">
                        {booking.roomType}
                        {booking.roomNumber ? ` · Room ${booking.roomNumber}` : ""}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs text-muted">Price</dt>
                    <dd className="font-medium">{formatCurrency(booking.price)}</dd>
                </div>
                <div>
                    <dt className="text-xs text-muted">Booked on</dt>
                    <dd className="font-medium">{formatDate(booking.bookedAt)}</dd>
                </div>
            </dl>
        </article>
    );
}