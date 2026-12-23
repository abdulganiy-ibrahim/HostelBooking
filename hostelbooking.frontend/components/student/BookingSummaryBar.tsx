import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils/format";
import type { RoomSelection } from "@/types/hostel";

interface BookingSummaryBarProps {
    selection: RoomSelection;
    onBook: () => void;
}

/** Floating bar that appears once a room is chosen. It sits above the tab bar on phones. */
export function BookingSummaryBar({ selection, onBook }: BookingSummaryBarProps) {
    return (
        <div className="fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-20 px-4 lg:bottom-6 lg:left-64 lg:px-8">
            <div className="mx-auto flex max-w-3xl animate-fade-up items-center justify-between gap-3 rounded-2xl bg-ink-900 p-3 pl-5 text-white shadow-lift">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                        {selection.room.name} · {selection.block.name}
                    </p>
                    <p className="text-xs text-ink-300">{formatCurrency(selection.room.price)}</p>
                </div>
                <Button size="sm" onClick={onBook} className="shrink-0">
                    Book this room
                </Button>
            </div>
        </div>
    );
}