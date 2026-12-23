import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types/navigation";

export const adminNavItems: NavItem[] = [
    { label: "Hostels", href: ROUTES.adminHostels, icon: "building-2", exact: true },
    { label: "Create hostel", href: ROUTES.adminNewHostel, icon: "plus-circle" },
    { label: "Booked rooms", href: ROUTES.adminBookings, icon: "calendar-check" },
];