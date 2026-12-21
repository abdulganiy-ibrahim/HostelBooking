import { Skeleton } from "@/components/ui/Skeleton";

export default function HostelsLoading() {
    return (
        <>
            <div className="mb-8 space-y-3">
                <Skeleton className="h-8 w-40" />
                <Skeleton className="h-4 w-72 max-w-full" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="overflow-hidden rounded-2xl border border-border bg-white">
                        <Skeleton className="aspect-16/10 rounded-none" />
                        <div className="space-y-3 p-5">
                            <Skeleton className="h-5 w-2/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}