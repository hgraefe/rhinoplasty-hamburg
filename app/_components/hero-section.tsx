import {getTranslation} from "@/app/util";

export default function HeroSection({lang}: { lang: string }) {
    return (
        <section id={"hero"}
                 className={"bg-primary grid gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-5rem)] relative overflow-hidden text-light"}>
            <div
                className={"relative z-30 size-full flex flex-col col-span-12 md:col-span-8 md:justify-center lg:col-start-2 xl:col-span-6 mt-[4.5rem] px-2 space-y-8 xl:space-y-6 md:-top-1/4 lg:-top-[12.5%] xl:-top-[20%]"}>
                <h2 className={"text-4xl leading-[3rem] xl:text-5xl font-bold"}>{getTranslation(lang, "home-hero-title")}</h2>
                <p className={"text-light-sub md:w-[60%] xl:w-[90%]"}>{getTranslation(lang, "home-hero-text")}</p>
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
            <div className={"absolute inset-0 flex justify-center"}>
                <div className={"relative aspect-[45/32] h-[40rem] md:h-[48rem] lg:h-[50rem] xl:h-[58rem]"}
                     style={{
                         backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 1024%22 fill=%22none%22%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22%23040827%22/%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22url(%23paint0_radial_11_18)%22 fill-opacity=%220.2%22/%3E%3Cdefs%3E%3CradialGradient id=%22paint0_radial_11_18%22 cx=%220%22 cy=%220%22 r=%221%22 gradientUnits=%22userSpaceOnUse%22 gradientTransform=%22translate(477 522) rotate(48.669) scale(668.525 940.114)%22%3E%3Cstop offset=%220.265%22 stop-color=%22%230F23C0%22 stop-opacity=%220.7%22/%3E%3Cstop offset=%220.65%22 stop-color=%22%23040827%22 stop-opacity=%220.3%22/%3E%3Cstop offset=%220.845%22 stop-color=%22%23040827%22/%3E%3C/radialGradient%3E%3C/defs%3E%3C/svg%3E')",
                         backgroundSize: "cover",
                         backgroundPosition: "center"
                     }}/>
            </div>
        </section>
    )
}