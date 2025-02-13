import BlueBanner from "@/app/_components/blue-banner";
import WhiteBanner from "@/app/_components/white-banner";
import Cards from "@/app/_components/cards";
import HeroSection from "@/app/_components/hero-section";

export default async function Home() {
    return (
        <main>
            <HeroSection lang={"en"}/>
            <BlueBanner lang={"en"}/>
            <WhiteBanner lang={"en"}/>
            <Cards lang={"en"} cards={[
                {title: "1", path: "/1"},
                {title: "2", path: "/2"},
                {title: "3", path: "/3"},
                {title: "4", path: `/en/kontakt`}
            ]} title={"about-nose"}/>
        </main>
    );
}