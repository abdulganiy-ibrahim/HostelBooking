import { BedDouble } from "lucide-react";
import type { PreviewRoom } from "@/types/homepage";

const statusStyles = {
    available: { label: "Available", pill: "bg-success-50 text-success-700", dot: "bg-success-500" },
    booked: { label: "Booked", pill: "bg-ink-100 text-ink-600", dot: "bg-ink-400" },
} as const;

export function RoomPreviewCard({ room }: { room: PreviewRoom }) {
    const status = statusStyles[room.status];

    return (
        <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white p-4 shadow-lift">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <BedDouble className="size-5" />
            </span>

            <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-semibold">
                    {room.hostel} · {room.room}
                </p>
                <p className="truncate text-xs text-muted">{room.detail}</p>
            </div>

            <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.pill}`}
            >
                <span className={`size-1.5 rounded-full ${status.dot}`} />
                {status.label}
            </span>
        </div>
    );
}