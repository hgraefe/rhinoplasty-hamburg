import {getTranslation} from "@/app/util";
import Stats from "@/app/_components/dr-graefe/stats";

export default function BlueBanner({lang}: { lang: string }) {
    return (
        <section id={"blue-banner"}
                 className={"bg-light grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center text-primary"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "blue-banner-title")}</h2>
                    <p className={"text-primary/80 lg:columns-2"}>{getTranslation(lang, "blue-banner-text")}</p>
                </div>
                <Stats lang={lang} tone={"light"} className={"w-full lg:w-[90%]"}/>
            </div>
        </section>
    )
}