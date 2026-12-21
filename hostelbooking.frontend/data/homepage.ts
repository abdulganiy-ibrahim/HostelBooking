import { BedDouble, Building2, LayoutDashboard, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import type { HomepageContent } from "@/types/homepage";

export const homepageContent: HomepageContent = {
    signIn: { label: "Sign in", href: ROUTES.signIn },

    hero: {
        badge: "Student housing, simplified",
        titleLead: "Your hostel room,",
        titleHighlight: "sorted in minutes.",
        description:
            "Browse available hostels, pick the exact room you want, and book it online, with no queues and no back-and-forth.",
        primaryCta: { label: "Get started", href: ROUTES.signUp },
        secondaryCta: { label: "See features", href: "#features" }
    },

    // Sample cards for the hero visual (decorative only)
    previewRooms: [
        { id: "r1", hostel: "Amina Hall", room: "Room 204", detail: "2 beds · Ensuite", status: "available" },
        { id: "r2", hostel: "Unity Lodge", room: "Room 112", detail: "4 beds · Shared", status: "available" },
        { id: "r3", hostel: "Crescent House", room: "Room 009", detail: "1 bed · Ensuite", status: "booked" },
    ],

    features: {
        heading: "Everything you need, nothing you don't",
        subheading: "A small, focused set of tools for students and hostel admins.",
        items: [
            {
                id: "auth",
                title: "Secure sign up & sign in",
                description: "Create your account in under a minute and pick up right where you left off.",
                audience: "Everyone",
                icon: ShieldCheck,
            },
            {
                id: "browse",
                title: "Browse available hostels",
                description: "See every hostel that's open for booking, all in one clean list.",
                audience: "Students",
                icon: Building2,
            },
            {
                id: "select",
                title: "Choose your room",
                description: "Pick the exact room that suits you and reserve it in a few taps.",
                audience: "Students",
                icon: BedDouble,
            },
            {
                id: "admin",
                title: "Admin control panel",
                description: "Upload new hostels and keep track of every booked room from one dashboard.",
                audience: "Admins",
                icon: LayoutDashboard,
            },
        ],
    },
};