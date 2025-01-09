import {getTranslation} from "@/app/util";

export default function WhiteBanner({lang}: { lang: string }) {
    return (
        <section id={"white-banner"}
                 className={"grid xl:grid-cols-xl xl:gap-5 justify-center xl:my-32"}>
            <h3 className={"col-span-12 font-bold xl:text-4xl"}>{getTranslation(lang, "white-banner-title")}</h3>
            <p className={"columns-2 col-span-12 gap-5 "}>{getTranslation(lang, "white-banner-text")}</p>
        </section>
    )
}