import {getDictionaryNumber, getTranslation} from "@/app/util";
import BlueBannerCounter from "@/app/_components/bue-banner-counter";

export default function BlueBanner({lang}: { lang: string }) {
    return (
        <section id={"blue-banner"}
                 className={"bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center text-light xl:h-96"}>
            <div className={"col-span-12 flex justify-around items-center"}>
                <div className={"xl:w-[40%] xl:space-y-3"}>
                    <h3 className={"text-4xl font-bold"}>{getTranslation(lang, "blue-banner-title")}</h3>
                    <p className={""}>{getTranslation(lang, "blue-banner-text")}</p>
                </div>
                <BlueBannerCounter lang={lang}/>
            </div>
        </section>
    )
}