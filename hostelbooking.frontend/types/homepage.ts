import type { LucideIcon } from "lucide-react";

export interface Cta {
    label: string;
    href: string;
}

export interface HeroContent {
    badge: string;
    titleLead: string;
    titleHighlight: string;
    description: string;
    primaryCta: Cta;
    secondaryCta: Cta;
}

export interface PreviewRoom {
    id: string;
    hostel: string;
    room: string;
    detail: string;
    status: "available" | "booked";
}

export interface Feature {
    id: string;
    title: string;
    description: string;
    audience: "Everyone" | "Students" | "Admins";
    icon: LucideIcon;
}

export interface FeaturesContent {
    heading: string;
    subheading: string;
    items: Feature[];
}

export interface HomepageContent {
    signIn: Cta;
    hero: HeroContent;
    previewRooms: PreviewRoom[];
    features: FeaturesContent;
}