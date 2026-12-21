import type { BookingStatus } from "@/types/booking";

const styles: Record<BookingStatus, string> = {
    confirmed: "bg-success-50 text-success-700",
    pending: "bg-warning-50 text-warning-700",
    cancelled: "bg-danger-50 text-danger-700",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
            {status}
        </span>
    );
}