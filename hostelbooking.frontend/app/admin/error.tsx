"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
    return (
        <EmptyState
            icon={TriangleAlert}
            title="Something went wrong"
            description="We couldn't load this page. Check your connection and try again."
        >
            <Button onClick={reset}>Try again</Button>
        </EmptyState>
    );
}