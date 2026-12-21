import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { siteConfig } from "@/config/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
    variable: "--font-bricolage",
    subsets: ["latin"],
    display: "swap",
});

const instrument = Instrument_Sans({
    variable: "--font-instrument",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: `${siteConfig.name} | Hostel Booking`,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
};

export const viewport: Viewport = {
    themeColor: "#7a34e6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
        >
            <body className="min-h-dvh flex flex-col">
                {children}
                <Toaster position="top-center" richColors closeButton />
            </body>
        </html>
    );
}