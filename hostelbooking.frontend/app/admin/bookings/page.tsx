import type { Metadata } from "next";
import { CalendarX2 } from "lucide-react";
import { BookingCard } from "@/components/admin/BookingCard";
import { BookingsTable } from "@/components/admin/BookingsTable";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { getBookings } from "@/services/booking.server";

export const metadata: Metadata = { title: "Booked rooms" };

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <>
      <PageHeader title="Booked rooms" description="See which students have booked which rooms." />

      {bookings.length === 0 ? (
        <EmptyState
          icon={CalendarX2}
          title="No bookings yet"
          description="When students book rooms, they'll show up here."
        />
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {bookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
          <div className="hidden md:block">
            <BookingsTable bookings={bookings} />
          </div>
        </>
      )}
    </>
  );
}