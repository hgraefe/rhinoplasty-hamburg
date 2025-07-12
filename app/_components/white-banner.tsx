import {getTranslation} from "@/app/util";

export default function WhiteBanner({lang}: { lang: string }) {
    return (
        <section id={"white-banner"}
                 className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "white-banner-title")}</h3>
                    <p className={"text-sm text-justify lg:text-base lg:columns-2 xl:text-lg hyphens-auto"}>{getTranslation(lang, "white-banner-text")}</p>
                </div>
            </div>
        </section>
    )
}