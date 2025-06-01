import {getTranslation} from "@/app/util";
import BlueBannerCounter from "@/app/_components/bue-banner-counter";

export default function BlueBanner({lang}: { lang: string }) {
    return (
        <section id={"blue-banner"}
                 className={"bg-primary grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center text-light"}>
            <div className={"col-span-12 flex flex-col lg:flex-row space-y-12 lg:space-y-0 items-center lg:items-start lg:justify-between py-default"}>
                <div className={"space-y-2 lg:w-[50%] xl:space-y-3"}>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "blue-banner-title")}</h3>
                    <p className={"text-light-sub text-sm lg:text-base xl:text-lg"}>{getTranslation(lang, "blue-banner-text")}</p>
                </div>
                <BlueBannerCounter lang={lang}/>
            </div>
        </section>
    )
}