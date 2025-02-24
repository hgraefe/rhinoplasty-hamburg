import {getTranslation} from "@/app/util";

export default function HeroSection({lang}: { lang: string }) {
    //TODO: Make the background images responsive

    return (
        <section id={"hero"}
                 className={"bg-primary grid grid-cols-xs gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-5rem)] relative overflow-hidden text-light"}>
            <div
                className={"z-20 size-full flex flex-col xl:justify-center col-span-12 xl:col-start-2 xl:col-span-6 mt-[4.5rem] px-2 space-y-8 xl:space-y-6 xl:pb-20"}>
                <h2 className={"text-4xl leading-[3rem] xl:text-5xl font-bold"}>{getTranslation(lang, "home-hero-title")}</h2>
                <p className={"text-light-sub text-sm xl:w-[80%]"}>{getTranslation(lang, "home-hero-text")}</p>
                {/*<Link href={"#"}*/}
                {/*      className={"font-bold underline hover:no-underline xl:pt-3 flex items-center space-x-4 group"}>*/}
                {/*    <span>{getTranslation(lang, "home-hero-button")}</span>*/}
                {/*    <ArrowSmall*/}
                {/*        className={"xl:-translate-x-2 xl:duration-500 ease-in-out group-hover:translate-x-0 w-5"}/>*/}
                {/*</Link>*/}
            </div>
            {/*<div className={"absolute inset-0 z-10 flex justify-center items-end"}>*/}
            {/*    <div className={"relative opacity-65 h-full xl:size-[921px] xl:-right-[28rem] bg-[url('/assets/hero-stock-small.png')] md:bg-[url('/assets/hero-stock.png')]"}*/}
            {/*         style={{*/}
            {/*             backgroundSize: "cover",*/}
            {/*             backgroundPosition: "center"*/}
            {/*         }}/>*/}
            {/*</div>*/}
            <div className={"absolute inset-0 flex justify-center items-center"}>
                <div className={"w-[1000px] h-[711px] xl:w-[1440px] xl:h-[1024px]"}
                     style={{
                         backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 1024%22 fill=%22none%22%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22%23040827%22/%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22url(%23paint0_radial_11_18)%22 fill-opacity=%220.2%22/%3E%3Cdefs%3E%3CradialGradient id=%22paint0_radial_11_18%22 cx=%220%22 cy=%220%22 r=%221%22 gradientUnits=%22userSpaceOnUse%22 gradientTransform=%22translate(477 522) rotate(48.669) scale(668.525 940.114)%22%3E%3Cstop offset=%220.265%22 stop-color=%22%230F23C0%22 stop-opacity=%220.7%22/%3E%3Cstop offset=%220.65%22 stop-color=%22%23040827%22 stop-opacity=%220.3%22/%3E%3Cstop offset=%220.845%22 stop-color=%22%23040827%22/%3E%3C/radialGradient%3E%3C/defs%3E%3C/svg%3E')",
                         backgroundSize: "cover",
                         backgroundPosition: "center left"
                     }}/>
            </div>
        </section>
    )
}