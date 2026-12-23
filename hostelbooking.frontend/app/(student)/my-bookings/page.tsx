import type { Metadata } from "next";
import { CalendarX2 } from "lucide-react";
import { MyBookingCard } from "@/components/booking/MyBookingCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { ROUTES } from "@/constants/routes";
import { getMyBookings } from "@/services/my-booking.server";

export const metadata: Metadata = { title: "My bookings" };

export default async function MyBookingsPage() {
    const bookings = await getMyBookings();

    return (
        <>
            <PageHeader title="My bookings" description="The rooms you've booked." />

            {bookings.length === 0 ? (
                <EmptyState
                    icon={CalendarX2}
                    title="No bookings yet"
                    description="Find a hostel you like and book a room. It will show up here."
                >
                    <LinkButton href={ROUTES.hostels}>Browse hostels</LinkButton>
                </EmptyState>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {bookings.map((booking) => (
                        <MyBookingCard key={booking.id} booking={booking} />
                    ))}
                </div>
            )}
        </>
    );
}