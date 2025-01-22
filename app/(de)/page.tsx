import BlueBanner from "@/app/_components/blue-banner";
import WhiteBanner from "@/app/_components/white-banner";
import Cards from "@/app/_components/cards";
import HeroSection from "@/app/_components/hero-section";

export default function Home() {
    return (
        <main>
            <HeroSection lang={"de"}/>
            <BlueBanner lang={"de"}/>
            <WhiteBanner lang={"de"}/>
            <Cards lang={"de"} cards={[{title: "1", path: "/1"}, {title: "2", path: "/2"}, {title: "3", path: "/3"}, {
                title: "4",
                path: `/kontakt`
            }]} title={"about-nose"}/>
        </main>
    );
}