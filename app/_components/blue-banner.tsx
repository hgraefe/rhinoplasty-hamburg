import {getDictionaryNumber, getTranslation} from "@/app/util";

export default function BlueBanner({lang}: { lang: string }) {
    return (
        <section id={"blue-banner"}
                 className={"bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center text-light xl:h-96"}>
            <div className={"col-span-12 flex justify-around items-center"}>
                <div className={"xl:w-[40%] xl:space-y-3"}>
                    <h3 className={"text-4xl font-bold"}>{getTranslation(lang, "blue-banner-title")}</h3>
                    <p className={""}>{getTranslation(lang, "blue-banner-text")}</p>
                </div>
                <div className={"xl:w-[25%]"}>
                    <div className={"xl:space-y-2"}>
                        <h3 className={"font-bold text-[6rem] leading-[6rem]"}>{getDictionaryNumber(lang, "blue-banner-operative-experience-value")}</h3>
                        <h4 className={"font-bold text-2xl"}>{getTranslation(lang, "blue-banner-operative-experience-title")}</h4>
                    </div>
                    <div className={"xl:space-y-2"}>
                        <h3 className={"font-bold text-[6rem] leading-[6rem]"}>{getDictionaryNumber(lang, "blue-banner-successful-operations-value")}</h3>
                        <h4 className={"font-bold text-2xl"}>{getTranslation(lang, "blue-banner-successful-operations-title")}</h4>
                    </div>
                </div>
            </div>
        </section>
    )
}