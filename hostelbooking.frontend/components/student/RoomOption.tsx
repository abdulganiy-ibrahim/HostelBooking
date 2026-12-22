import { Check } from "lucide-react";
import { formatCurrency } from "@/lib/utils/format";
import type { RoomTypeDetails } from "@/types/hostel";

interface RoomOptionProps {
  room: RoomTypeDetails;
  selected: boolean;
  onSelect: () => void;
}

export function RoomOption({ room, selected, onSelect }: RoomOptionProps) {
  const soldOut = room.availableRooms <= 0;
  const low = !soldOut && room.availableRooms <= 3;

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={soldOut}
      aria-pressed={selected}
      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
        selected
          ? "border-primary bg-primary-soft ring-4 ring-brand-100"
          : soldOut
            ? "cursor-not-allowed border-border bg-ink-50 opacity-60"
            : "border-border bg-white hover:border-brand-300"
      }`}
    >
      <span
        className={`grid size-6 shrink-0 place-items-center rounded-full border-2 transition ${
          selected ? "border-primary bg-primary text-white" : "border-ink-300"
        }`}
      >
        {selected && <Check className="size-3.5" aria-hidden />}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{room.name}</span>
        <span className={`block text-xs ${low ? "font-medium text-warning-700" : "text-muted"}`}>
          {soldOut ? "Fully booked" : low ? `Only ${room.availableRooms} left` : `${room.availableRooms} available`}
        </span>
      </span>

      <span className="font-display font-bold">{formatCurrency(room.price)}</span>
    </button>
  );
}