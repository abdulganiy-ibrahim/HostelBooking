"use client";

import { useMemo, useState } from "react";
import type { Booking } from "@/types/booking";
import type { BlockDetails, RoomSelection } from "@/types/hostel";
import { BookingSummaryBar } from "./BookingSummaryBar";
import { ConfirmBookingModal } from "./ConfirmBookingModal";
import { ExistingBookingNotice } from "./ExistingBookingNotice";
import { RoomOption } from "./RoomOption";

interface RoomSelectorProps {
    hostelName: string;
    blocks: BlockDetails[];
    activeBooking: Booking | null;
}

export function RoomSelector({ hostelName, blocks, activeBooking }: RoomSelectorProps) {
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const locked = activeBooking !== null;

    // Derived from the latest data, so a sold-out room (or a new booking) clears the selection by itself
    const selection = useMemo<RoomSelection | null>(() => {
        if (locked) return null;
        for (const block of blocks) {
            const room = block.roomTypes.find((r) => r.id === selectedRoomId);
            if (room && room.availableRooms > 0) return { block, room };
        }
        return null;
    }, [blocks, selectedRoomId, locked]);

    return (
        <section aria-labelledby="rooms-heading">
            <h2 id="rooms-heading" className="text-xl font-bold sm:text-2xl">
                Choose your room
            </h2>
            <p className="mt-1 text-sm text-muted">Pick a room type from any block, then confirm your booking.</p>

            {activeBooking && <ExistingBookingNotice booking={activeBooking} />}

            <div className="mt-6 space-y-5">
                {blocks.map((block) => (
                    <div key={block.id} className="rounded-2xl border border-border bg-white p-4 shadow-soft sm:p-6">
                        <h3 className="font-display text-lg font-semibold">{block.name}</h3>
                        {block.description && <p className="mt-1 text-sm text-muted">{block.description}</p>}

                        <div className="mt-4 grid gap-3 md:grid-cols-2">
                            {block.roomTypes.map((room) => (
                                <RoomOption
                                    key={room.id}
                                    room={room}
                                    disabled={locked}
                                    selected={room.id === selection?.room.id}
                                    onSelect={() => setSelectedRoomId(room.id)}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {selection && <div className="h-24" aria-hidden />}
            {selection && <BookingSummaryBar selection={selection} onBook={() => setConfirmOpen(true)} />}

            <ConfirmBookingModal
                open={confirmOpen && selection !== null}
                onClose={() => setConfirmOpen(false)}
                hostelName={hostelName}
                selection={selection}
            />
        </section>
    );
}