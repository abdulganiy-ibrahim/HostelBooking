import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HostelMedia } from "../hostel/HostelMedia";
import { ROUTES } from "@/constants/routes";
import { formatCurrency } from "@/lib/utils/format";
import type { HostelListItem } from "@/types/hostel";

export function StudentHostelCard({ hostel }: { hostel: HostelListItem }) {
    const soldOut = hostel.availableRooms <= 0;

    return (
        <Link
            href={ROUTES.hostelDetails(hostel.id)}
            className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift ${soldOut ? "opacity-75" : ""
                }`}
        >
            <div className="relative">
                <HostelMedia url={hostel.mediaUrl} type={hostel.mediaType} alt={hostel.name} className="aspect-16/10" />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
                    {formatCurrency(hostel.price)}
                </span>
                <span
                    className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold ${soldOut ? "bg-ink-900/80 text-white" : "bg-success-50 text-success-700"
                        }`}
                >
                    {soldOut ? "Fully booked" : "Available"}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold">{hostel.name}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{hostel.description}</p>

                <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <span className="text-muted">
                        {soldOut
                            ? "No rooms left"
                            : `${hostel.availableRooms} room${hostel.availableRooms === 1 ? "" : "s"} left`}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        View rooms
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                </div>
            </div>
        </Link>
    );
}