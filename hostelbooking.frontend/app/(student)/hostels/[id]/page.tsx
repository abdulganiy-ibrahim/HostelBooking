import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { HostelMedia } from "@/components/hostel/HostelMedia";
import { RoomSelector } from "@/components/student/RoomSelector";
import { ROUTES } from "@/constants/routes";
import { formatCurrency } from "@/lib/utils/format";
import { getHostelDetails } from "@/services/student-hostel.server";
import { getMyBookings } from "@/services/my-booking.server";

export const metadata: Metadata = { title: "Hostel details" };

export default async function HostelDetailsPage(props: PageProps<"/hostels/[id]">) {
    const { id } = await props.params;
    const [hostel, bookings] = await Promise.all([getHostelDetails(id), getMyBookings()]);
    if (!hostel) notFound();

    const activeBooking = bookings.find((booking) => booking.status !== "cancelled") ?? null;

    return (
        <>
            <Link
                href={ROUTES.hostels}
                className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary"
            >
                <ArrowLeft className="size-4" aria-hidden />
                All hostels
            </Link>

            <HostelMedia
                url={hostel.mediaUrl}
                type={hostel.mediaType}
                alt={hostel.name}
                controls
                className="aspect-video rounded-3xl sm:aspect-21/9"
            />

            <div className="mt-6 mb-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl">
                    <h1 className="text-3xl font-bold sm:text-4xl">{hostel.name}</h1>
                    <p className="mt-3 leading-relaxed text-ink-600">{hostel.description}</p>
                </div>
                <span className="inline-flex shrink-0 self-start rounded-full bg-primary-soft px-4 py-2 font-display font-bold text-brand-800">
                    {formatCurrency(hostel.price)}
                </span>
            </div>

            <RoomSelector hostelName={hostel.name} blocks={hostel.blocks} activeBooking={activeBooking} />
        </>
    );
}