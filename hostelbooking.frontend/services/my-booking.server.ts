import { serverFetch } from "@/lib/api/server";
import type { Booking } from "@/types/booking";

export const getMyBookings = () => serverFetch<Booking[]>("/bookings/me");