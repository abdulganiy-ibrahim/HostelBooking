import { Skeleton } from "@/components/ui/Skeleton";

export default function HostelDetailsLoading() {
    return (
        <>
            <Skeleton className="mb-5 h-4 w-24" />
            <Skeleton className="aspect-video rounded-3xl sm:aspect-21/9" />
            <div className="mt-6 mb-10 space-y-3">
                <Skeleton className="h-9 w-2/3" />
                <Skeleton className="h-4 w-full max-w-2xl" />
                <Skeleton className="h-4 w-4/5 max-w-2xl" />
            </div>
            <Skeleton className="mb-5 h-7 w-48" />
            <Skeleton className="h-44 w-full rounded-2xl" />
        </>
    );
}