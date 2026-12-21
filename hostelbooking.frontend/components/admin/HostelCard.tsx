import { Building2 } from "lucide-react";
import { getHostelStats } from "@/lib/hostel/stats";
import { formatCurrency } from "@/lib/utils/format";
import type { Hostel } from "@/types/hostel";

export function HostelCard({ hostel }: { hostel: Hostel }) {
    const stats = getHostelStats(hostel);
    const items = [
        { label: "Blocks", value: stats.blocks },
        { label: "Room types", value: stats.roomTypes },
        { label: "Rooms", value: stats.rooms },
    ];

    return (
        <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
            <div className="relative aspect-16/10 bg-linear-to-br from-brand-100 to-brand-200">
                {hostel.mediaUrl && hostel.mediaType === "video" ? (
                    <video
                        src={`${hostel.mediaUrl}#t=0.1`}
                        muted
                        playsInline
                        preload="metadata"
                        className="size-full object-cover"
                    />
                ) : hostel.mediaUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={hostel.mediaUrl}
                        alt={hostel.name}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                    />
                ) : (
                    <div className="grid size-full place-items-center text-brand-400">
                        <Building2 className="size-12" aria-hidden />
                    </div>
                )}
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
                    {formatCurrency(hostel.price)}
                </span>
            </div>

            <div className="p-5">
                <h3 className="font-display text-lg font-semibold">{hostel.name}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{hostel.description}</p>

                <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                    {items.map((item) => (
                        <div key={item.label}>
                            <dd className="font-display text-lg font-bold">{item.value}</dd>
                            <dt className="text-xs text-muted">{item.label}</dt>
                        </div>
                    ))}
                </dl>
            </div>
        </article>
    );
}