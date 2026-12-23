import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types/navigation";

export const studentNavItems: NavItem[] = [
    { label: "Hostels", href: ROUTES.hostels, icon: "building-2" },
    { label: "My bookings", href: ROUTES.myBookings, icon: "calendar-check" },
];