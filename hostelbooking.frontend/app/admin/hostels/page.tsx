import type { Metadata } from "next";
import { Building2, Plus } from "lucide-react";
import { HostelCard } from "@/components/admin/HostelCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { ROUTES } from "@/constants/routes";
import { getHostels } from "@/services/hostel.server";

export const metadata: Metadata = { title: "Hostels" };

export default async function AdminHostelsPage() {
    const hostels = await getHostels();

    const createButton = (
        <LinkButton href={ROUTES.adminNewHostel}>
            <Plus className="size-4" aria-hidden />
            Create hostel
        </LinkButton>
    );

    return (
        <>
            <PageHeader
                title="Hostels"
                description="Every hostel you've created, with its blocks and rooms."
                action={hostels.length > 0 ? createButton : undefined}
            />

            {hostels.length === 0 ? (
                <EmptyState
                    icon={Building2}
                    title="No hostels yet"
                    description="Create your first hostel so students can start browsing and booking rooms."
                >
                    {createButton}
                </EmptyState>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {hostels.map((hostel) => (
                        <HostelCard key={hostel.id} hostel={hostel} />
                    ))}
                </div>
            )}
        </>
    );
}