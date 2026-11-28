import Link from "next/link";
import Image from "next/image";
import {ArrowSmall, getText, getTranslation} from "@/app/util";
import Reveal from "@/app/_components/reveal";
import Kicker from "@/app/_components/kicker";
import WithExperienceYears from "@/app/_components/experience-years";

export default function HeroSection({lang}: { lang: string }) {
    return (
        <section id={"hero"}
                 className={"bg-primary grid gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-5rem)] relative overflow-hidden text-light"}>
            <div
                className={"relative z-30 size-full flex flex-col col-span-12 md:col-span-8 md:justify-center lg:col-start-2 xl:col-span-6 mt-[4.5rem] px-2 space-y-8 xl:space-y-6 md:-top-1/4 lg:-top-[12.5%] xl:-top-[20%]"}>
                <Reveal immediate><Kicker dark>{getTranslation(lang, "home-hero-kicker")}</Kicker></Reveal>
                <Reveal immediate delay={100}>
                    <h1 className={"text-4xl leading-[3rem] xl:text-6xl xl:leading-[1.1] font-bold"}>{getTranslation(lang, "home-hero-title")}</h1>
                </Reveal>
                <Reveal immediate delay={200}>
                    <p className={"text-light-sub !text-left max-w-xl !leading-relaxed"}><WithExperienceYears text={getText(lang, "home-hero-text")}/></p>
                </Reveal>
                <Reveal immediate delay={250}>
                    {/* Gestaltete Signatur (bewusst nicht die echte Unterschrift) */}
                    <Image src={"/assets/signature.webp"} alt={""} aria-hidden width={900} height={611}
                           className={"w-44 xl:w-52 h-auto -my-2"}/>
                </Reveal>
                <Reveal immediate delay={300} className={"flex flex-wrap gap-3"}>
                    <Link href={`/${lang}/kontakt`} className={"group btn btn-light"}>
                        {getTranslation(lang, "dr-graefe-cta-contact")}
                        <ArrowSmall className={"w-6 motion-safe:transition-transform group-hover:translate-x-1"}/>
                    </Link>
                    <Link href={`/${lang}/dr-graefe`} className={"btn btn-outline"}>
                        {getTranslation(lang, "home-hero-cta-about")}
                    </Link>
                </Reveal>
            </div>
            <div className={"absolute inset-0 z-20 bg-gradient-to-t from-primary to-20% to-transparent"}/>
            <div className={"absolute inset-0 z-10 container mx-auto flex justify-end items-end"}>
                {/*<div*/}
                {/*    className={"relative opacity-65 aspect-[289/401] min-h-[20rem] h-1/2 max-h-[25rem] md:h-3/4 md:max-h-[32rem] lg:min-h-[20rem] lg:h-3/4 lg:max-h-[30rem] xl:min-h-[38rem] xl:h-3/4 xl:max-h-[64rem] -right-16 bg-[url('/assets/hero-stock-small.jpg')]"}*/}
                {/*    style={{*/}
                {/*        backgroundSize: "cover",*/}
                {/*        backgroundPosition: "center"*/}
                {/*    }}/>*/}
                <div
                    className={"relative opacity-85 aspect-[1500/1559] min-h-[20rem] h-1/2 max-h-[25rem] md:h-3/4 md:max-h-[32rem] lg:min-h-[20rem] lg:h-3/4 lg:max-h-[30rem] xl:min-h-[38rem] xl:h-3/4 xl:max-h-[64rem] lg:right-8 bottom-16 bg-[url('/assets/new-hero-12-08.webp')]"}
                    style={{
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}/>
            </div>
            <div aria-hidden className={"absolute inset-0"}
                 style={{background: "radial-gradient(ellipse 70% 60% at 28% 42%, rgba(209,188,152,0.08), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 85%, rgba(209,188,152,0.05), transparent 70%)"}}/>
        </section>
    )
}
