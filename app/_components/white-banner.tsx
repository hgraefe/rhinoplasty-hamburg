import {getTranslation} from "@/app/util";

export default function WhiteBanner({lang}: { lang: string }) {
    return (
        <section id={"white-banner"}
                 className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center py-default"}>
            <h3 className={"col-span-12 text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "white-banner-title")}</h3>
            <p className={"col-span-12 md:columns-2 gap-5 text-justify text-sm lg:text-base xl:text-lg"}>{getTranslation(lang, "white-banner-text")}</p>
        </section>
    )
}