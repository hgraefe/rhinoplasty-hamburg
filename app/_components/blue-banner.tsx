import Image from "next/image";
import Link from "next/link";
import {ArrowSmall, getTranslation} from "@/app/util";
import Stats from "@/app/_components/dr-graefe/stats";
import Reveal from "@/app/_components/reveal";

export default function BlueBanner({lang}: { lang: string }) {
    return (
        <section id={"blue-banner"}
                 className={"bg-light grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center text-primary"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"w-full lg:w-[90%] grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"}>
                    {/* Foto mit versetztem Goldrahmen */}
                    <Reveal from={"left"} className={"lg:col-span-5 px-4 lg:px-0"}>
                        <div className={"relative max-w-md mx-auto"}>
                            <div aria-hidden className={"absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] border border-gold-dark/40"}/>
                            <div className={"relative aspect-[900/1018] overflow-hidden rounded-[2rem] shadow-xl"}>
                                <Image src={"/assets/graefe-home.webp"} alt={"Dr. med. Hendrik Graefe"} fill
                                       sizes={"(min-width: 1024px) 28rem, 90vw"} className={"object-cover"}/>
                            </div>
                        </div>
                    </Reveal>
                    <div className={"lg:col-span-7 space-y-4 lg:space-y-6"}>
                        <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "blue-banner-title")}</h2>
                        <p className={"text-primary/80"}>{getTranslation(lang, "blue-banner-text")}</p>
                        <Link href={`/${lang}/dr-graefe`} className={"group btn btn-dark"}>
                            {getTranslation(lang, "home-hero-cta-about")}
                            <ArrowSmall className={"w-6 motion-safe:transition-transform group-hover:translate-x-1"}/>
                        </Link>
                    </div>
                </div>
                <Stats lang={lang} tone={"light"} className={"w-full lg:w-[90%]"}/>
            </div>
        </section>
    )
}
