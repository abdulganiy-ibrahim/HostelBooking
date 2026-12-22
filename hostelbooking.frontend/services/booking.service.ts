import { apiFetch } from "@/lib/api/client";
import type { Booking } from "@/types/booking";

export const bookingService = {
    create: (roomTypeId: string) =>
        apiFetch<Booking>("/bookings", { method: "POST", body: { roomTypeId } }),
};