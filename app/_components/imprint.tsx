import {getTranslation} from "@/app/util";

export default function Imprint({imprint, lang}: { imprint: string, lang: string }) {
    // TODO: Add translation support for imprint text
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "footer-legal-imprint")}</h3>
                    <p className="whitespace-pre-line">
                        {imprint}
                    </p>
                </div>
            </div>
        </main>
    )
}