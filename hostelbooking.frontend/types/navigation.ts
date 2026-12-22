export type NavIcon =
    | "building-2"
    | "calendar-check"
    | "plus-circle";

export interface NavItem {
    label: string;
    href: string;
    icon: NavIcon;
    exact?: boolean;
}