import { homepageContent } from "@/data/homepage";
import { siteConfig } from "@/config/site";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { FeaturesSection } from "./FeaturesSection";
import { Footer } from "./Footer";

export function HomePage() {
    const { signIn, hero, previewRooms, features } = homepageContent;

    return (
        <>
            <Navbar signIn={signIn} />
            <main className="flex-1">
                <Hero content={hero} previewRooms={previewRooms} />
                <FeaturesSection content={features} />
            </main>
            <Footer siteName={siteConfig.name} />
        </>
    );
}