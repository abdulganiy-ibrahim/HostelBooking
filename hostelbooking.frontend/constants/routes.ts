export const ROUTES = {
    home: "/",
    signUp: "/authentication/signup",
    signIn: "/authentication/signin",
    admin: "/admin",
    adminHostels: "/admin/hostels",
    adminNewHostel: "/admin/hostels/new",
    adminBookings: "/admin/bookings",
    hostels: "/hostels",
    hostelDetails: (id: string) => `/hostels/${id}`,
    myBookings: "/my-bookings",
} as const;