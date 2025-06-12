import HeroSection from "@/app/_components/hero-section";
import BlueBanner from "@/app/_components/blue-banner";
import WhiteBanner from "@/app/_components/white-banner";
import Cards from "@/app/_components/cards";

export default function DefaultPage({lang}:{lang:string}) {
    return (
        <main>
            <HeroSection lang={lang}/>
            <BlueBanner lang={lang}/>
            <WhiteBanner lang={lang}/>
            <Cards lang={lang} cards={[
                {title: "septumplasty", path: `/${lang}/nasenkorrektur/septumplastik`},
                {title: "nosetip-correction", path: `/${lang}/nasenkorrektur/nasenspitzenkorrektur`},
                {title: "nosespine-correction", path: `/${lang}/nasenkorrektur/nasenrueckenkorrektur`},
                {title: "septorhinoplasty", path: `/${lang}/nasenkorrektur/septorhinoplastik`},
                {title: "nose-recorrection", path: `/${lang}/nasenkorrektur/nasennachkorrektur`}
            ]} title={"nose-correction"}/>
            {/*<QuoteBanner locale={"de"}/>*/}
        </main>
    )
}