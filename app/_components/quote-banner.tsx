import {getTranslation} from "@/app/util";
import Image from "next/image";

export default function QuoteBanner({locale}: { locale: string }) {
    return (
        <section id={"quote-banner"}
                 className={"relative bg-[url('/assets/blue-texture.jpg')] bg-contain grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center text-light min-h-96"}>
            <div className={"absolute inset-0 bg-primary/50"}></div>
            <div className={"relative flex col-span-12 justify-center py-default"}>
                <div className={"relative flex flex-col justify-center py-11 text-center space-y-6 w-4/5 md:space-y-12 md:w-1/2 md:-left-16 lg:left-0 z-40"}>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(locale, "quote-banner-title")}</h3>
                    <p className={"text-light-sub text-sm lg:text-base xl:text-lg"}>{getTranslation(locale, "quote-banner-text")}</p>
                </div>
                <div className={"absolute hidden inset-0 h-full md:flex overflow-hidden items-end justify-end"}>
                    <Image src={"/assets/graefe-upper-body.png"} alt={"graefe-upper-body"} width={582} height={600}
                           className={"aspect-[97/100] h-[80%] w-auto"}/>
                </div>
            </div>
        </section>
    )
}