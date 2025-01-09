import BlueBanner from "@/app/_components/blue-banner";
import WhiteBanner from "@/app/_components/white-banner";
import Cards from "@/app/_components/cards";
import HeroSection from "@/app/_components/hero-section";

export default async function Home({params}: Readonly<{ params: Promise<{ lang: string }> }>) {
    const lang = (await params).lang;
    return (
        <main>
            <HeroSection lang={lang}/>
            <BlueBanner lang={lang}/>
            <WhiteBanner lang={lang}/>
            <Cards lang={lang} cards={[{title: "1", path: "/1"}, {title: "2", path: "/2"}, {title: "3", path: "/3"}, {title: "4", path: `/${lang}/kontakt`}]}
                   title={"1"}/>
            <Cards lang={lang} cards={[{title: "2", path: "/2"}, {title: "3", path: "/3"}]} title={"2"}/>
        </main>
    );
}