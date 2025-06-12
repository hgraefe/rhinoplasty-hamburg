import {getTranslation} from "@/app/util";

export default function ComingSoon({lang}: { lang: string }) {
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center justify-center min-h-[50vh]"}>
                <h3 className={"text-3xl lg:text-5xl font-bold"}>Coming Soon</h3>
                <p className={"text-sm text-center lg:text-base xl:text-lg"}>{getTranslation(lang, "coming-soon-text")}</p>
            </div>
        </main>
    )
}