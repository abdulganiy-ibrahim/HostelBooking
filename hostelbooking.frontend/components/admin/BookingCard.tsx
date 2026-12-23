import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { Booking } from "@/types/booking";
import { BookingStatusBadge } from "../booking/BookingStatusBadge";

export function BookingCard({ booking }: { booking: Booking }) {
    return (
        <article className="rounded-2xl border border-border bg-white p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate font-display font-semibold">{booking.studentName}</p>
                    <p className="truncate text-xs text-muted">{booking.studentEmail}</p>
                </div>
                <BookingStatusBadge status={booking.status} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                <div>
                    <dt className="text-xs text-muted">Hostel · Block</dt>
                    <dd className="font-medium">{booking.hostelName} · {booking.blockName}</dd>
                </div>
                <div>
                    <dt className="text-xs text-muted">Room</dt>
                    <dd className="font-medium">
                        {booking.roomType}
                        {booking.roomNumber ? ` · ${booking.roomNumber}` : ""}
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