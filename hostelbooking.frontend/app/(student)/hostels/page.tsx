import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { HostelBrowser } from "@/components/student/HostelBrowser";
import { EmptyState } from "@/components/ui/EmptyState";
import { getAvailableHostels } from "@/services/student-hostel.server";

export const metadata: Metadata = { title: "Hostels" };

export default async function StudentHostelsPage() {
    const hostels = await getAvailableHostels();

    return (
        <>
            <PageHeader
                title="Find your hostel"
                description="Browse hostels with rooms available and book the one you like."
            />

            {hostels.length === 0 ? (
                <EmptyState
                    icon={Building2}
                    title="No hostels yet"
                    description="Hostels will appear here as soon as they're added. Check back soon."
                />
            ) : (
                <HostelBrowser hostels={hostels} />
            )}
        </>
    );
}