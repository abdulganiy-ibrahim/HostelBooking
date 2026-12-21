// services/booking.server.ts
import { serverFetch } from "@/lib/api/server";
import type { Booking } from "@/types/booking";

export const getBookings = () => serverFetch<Booking[]>("/admin/bookings");