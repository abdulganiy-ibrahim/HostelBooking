import { Skeleton } from "@/components/ui/Skeleton";

export default function MyBookingsLoading() {
    return (
        <>
            <div className="mb-8 space-y-3">
                <Skeleton className="h-8 w-44" />
                <Skeleton className="h-4 w-56 max-w-full" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 2 }, (_, i) => (
                    <Skeleton key={i} className="h-44 w-full rounded-2xl" />
                ))}
            </div>
        </>
    );
}