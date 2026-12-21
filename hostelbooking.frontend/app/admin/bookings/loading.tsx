import { Skeleton } from "@/components/ui/Skeleton";

export default function BookingsLoading() {
    return (
        <>
            <div className="mb-8 space-y-3">
                <Skeleton className="h-8 w-44" />
                <Skeleton className="h-4 w-64 max-w-full" />
            </div>
            <div className="space-y-3">
                {Array.from({ length: 5 }, (_, i) => (
                    <Skeleton key={i} className="h-24 w-full md:h-16" />
                ))}
            </div>
        </>
    );
}