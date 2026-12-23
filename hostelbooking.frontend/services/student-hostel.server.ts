import { ApiError } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/server";
import type { HostelDetails, HostelListItem } from "@/types/hostel";

export const getAvailableHostels = () => serverFetch<HostelListItem[]>("/hostels");

/** Returns null when the hostel doesn't exist, so the page can show a proper 404. */
export async function getHostelDetails(id: string): Promise<HostelDetails | null> {
    try {
        return await serverFetch<HostelDetails>(`/hostels/${encodeURIComponent(id)}`);
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
    }
}