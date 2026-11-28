import {getTranslation} from "@/app/util";
import LegalText from "@/app/_components/legal-text";
import {MedflexConsentStatus} from "@/app/_components/medflex";

export default function DataSecurity({dataSecurity, lang}: { dataSecurity: string, lang: string }) {
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h1 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "footer-legal-data-security")}</h1>
                    <LegalText text={dataSecurity}/>
                    <MedflexConsentStatus lang={lang}/>
                </div>
            </div>
        </main>
    )
}