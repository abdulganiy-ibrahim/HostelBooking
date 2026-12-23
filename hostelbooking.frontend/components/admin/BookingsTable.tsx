import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { Booking } from "@/types/booking";
import { BookingStatusBadge } from "../booking/BookingStatusBadge";

const columns = ["Student", "Hostel · Block", "Room", "Price", "Booked on", "Status"];

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-soft">
            <table className="w-full text-left text-sm">
                <thead className="bg-surface text-xs tracking-wide text-ink-600 uppercase">
                    <tr>
                        {columns.map((column) => (
                            <th key={column} scope="col" className="px-5 py-3.5 font-semibold whitespace-nowrap">
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {bookings.map((booking) => (
                        <tr key={booking.id} className="transition hover:bg-surface/50">
                            <td className="px-5 py-4">
                                <p className="font-medium">{booking.studentName}</p>
                                <p className="text-xs text-muted">{booking.studentEmail}</p>
                            </td>
                            <td className="px-5 py-4">
                                {booking.hostelName} · {booking.blockName}
                            </td>
                            <td className="px-5 py-4">
                                {booking.roomType}
                                {booking.roomNumber ? ` · ${booking.roomNumber}` : ""}
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">{formatCurrency(booking.price)}</td>
                            <td className="px-5 py-4 whitespace-nowrap">{formatDate(booking.bookedAt)}</td>
                            <td className="px-5 py-4">
                                <BookingStatusBadge status={booking.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}