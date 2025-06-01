import BlueBanner from "@/app/_components/blue-banner";
import WhiteBanner from "@/app/_components/white-banner";
import Cards from "@/app/_components/cards";
import HeroSection from "@/app/_components/hero-section";
import QuoteBanner from "@/app/_components/quote-banner";

export default function Home() {
    return (
        <main>
            <HeroSection lang={"de"}/>
            <BlueBanner lang={"de"}/>
            <WhiteBanner lang={"de"}/>
            <Cards lang={"de"} cards={[
                {title: "septumplasty", path: "/de/nasenkorrektur/septumplastik"},
                {title: "nosetip-correction", path: "/de/nasenkorrektur/nasenspitzenkorrektur"},
                {title: "nosespine-correction", path: "/de/nasenkorrektur/nasenrueckenkorrektur"},
                {title: "septorhinoplasty", path: `/de/nasenkorrektur/septorhinoplastik`},
                {title: "nose-recorrection", path: `/de/nasenkorrektur/nasennachkorrektur`}
            ]} title={"nose-correction"}/>
            <QuoteBanner locale={"de"}/>
        </main>
    );
}