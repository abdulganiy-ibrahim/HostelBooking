"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";

export function RouteError({ reset }: { reset: () => void }) {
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