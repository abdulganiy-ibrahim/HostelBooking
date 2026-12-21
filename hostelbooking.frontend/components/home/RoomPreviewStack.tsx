import { RoomPreviewCard } from "./RoomPreviewCard";
import type { PreviewRoom } from "@/types/homepage";

// Layout positions for each card, plus staggered float timing
const slots = [
    { position: "top-0 left-0", delay: "0s" },
    { position: "top-28 right-0", delay: "-2s" },
    { position: "top-56 left-3 sm:left-10", delay: "-4s" },
];

export function RoomPreviewStack({ rooms }: { rooms: PreviewRoom[] }) {
    return (
        <div aria-hidden="true" className="relative mx-auto h-80 w-full max-w-sm sm:h-96">
            {/* Tilted purple backdrop */}
            <div className="absolute inset-x-4 inset-y-2 rotate-3 rounded-[2rem] bg-linear-to-br from-brand-600 to-brand-900 shadow-lift" />

            {rooms.slice(0, slots.length).map((room, i) => (
                <div
                    key={room.id}
                    className={`absolute z-10 w-64 animate-float sm:w-72 ${slots[i].position}`}
                    style={{ animationDelay: slots[i].delay }}
                >
                    <RoomPreviewCard room={room} />
                </div>
            ))}
        </div>
    );
}