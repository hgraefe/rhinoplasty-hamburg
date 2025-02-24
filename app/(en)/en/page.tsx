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
                {title: "septumplasty", path: "/en/nasenkorrektur/septumplastik"},
                {title: "nosetip-correction", path: "/en/nasenkorrektur/nasenspitzenkorrektur"},
                {title: "nosespine-correction", path: "/en/nasenkorrektur/nasenrueckenkorrektur"},
                {title: "septorhinoplasty", path: `/en/nasenkorrektur/septorhinoplastik`},
                {title: "nose-recorrection", path: `/en/nasenkorrektur/nasennachkorrektur`}
            ]} title={"nose-correction"}/>
        </main>
    );
}