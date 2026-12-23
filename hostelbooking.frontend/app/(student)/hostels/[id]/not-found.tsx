import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { ROUTES } from "@/constants/routes";

export default function HostelNotFound() {
    return (
        <EmptyState
            icon={SearchX}
            title="Hostel not found"
            description="This hostel may have been removed, or the link is incorrect."
        >
            <LinkButton href={ROUTES.hostels}>Browse hostels</LinkButton>
        </EmptyState>
    );
}