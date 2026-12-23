import { Suspense, type ReactNode } from "react";
import { StudentGuard } from "@/components/student/StudentGuard";
import { PageLoader } from "@/components/ui/PageLoader";

export default function StudentLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<PageLoader />}>
            <StudentGuard>{children}</StudentGuard>
        </Suspense>
    );
}