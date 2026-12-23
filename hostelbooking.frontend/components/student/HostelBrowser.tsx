"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { TextField } from "@/components/ui/TextField";
import type { HostelListItem } from "@/types/hostel";
import { StudentHostelCard } from "./StudentHostelCard";

export function HostelBrowser({ hostels }: { hostels: HostelListItem[] }) {
    const [query, setQuery] = useState("");

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matches = q
            ? hostels.filter((h) => h.name.toLowerCase().includes(q) || h.description.toLowerCase().includes(q))
            : hostels;

        // Hostels with rooms first (the sort is stable, so the original order is kept within each group)
        return [...matches].sort((a, b) => Number(b.availableRooms > 0) - Number(a.availableRooms > 0));
    }, [hostels, query]);

    return (
        <>
            <div className="mb-6 max-w-md">
                <TextField
                    label="Search hostels"
                    type="search"
                    icon={Search}
                    placeholder="Search by name or description"
                    autoComplete="off"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
            </div>

            {results.length === 0 ? (
                <EmptyState
                    icon={SearchX}
                    title="No hostels match your search"
                    description="Try a different name or clear the search to see every hostel."
                />
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {results.map((hostel) => (
                        <StudentHostelCard key={hostel.id} hostel={hostel} />
                    ))}
                </div>
            )}
        </>
    );
}