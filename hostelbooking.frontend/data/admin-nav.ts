import { Building2, CalendarCheck, PlusCircle } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types/navigation";

export const adminNavItems: NavItem[] = [
    { label: "Hostels", href: ROUTES.adminHostels, icon: Building2, exact: true },
    { label: "Create hostel", href: ROUTES.adminNewHostel, icon: PlusCircle },
    { label: "Booked rooms", href: ROUTES.adminBookings, icon: CalendarCheck },
];