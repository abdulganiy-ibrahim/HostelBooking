// services/hostel.server.ts
import { serverFetch } from "@/lib/api/server";
import type { Hostel } from "@/types/hostel";

export const getHostels = () => serverFetch<Hostel[]>("/admin/hostels");