export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
    id: string;
    studentName: string;
    studentEmail: string;
    hostelName: string;
    blockName: string;
    roomType: string;
    roomNumber?: string | null;
    price: number;
    bookedAt: string;
    status: BookingStatus;
}