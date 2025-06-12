import Medflex from "@/app/_components/medflex";
import {getTranslation} from "@/app/util";
import Link from "next/link";
import Image from "next/image";

export default function Footer({lang}: { lang: string }) {
    return (
        <footer
            className={"text-light bg-primary grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center pb-10 pt-8 md:pt-12"}>
            <Medflex/>
            <div className={"flex flex-col col-span-5 p-2"}>
                <h3 className={"text-xl md:text-2xl lg:text-4xl font-bold"}>Dr. Graefe</h3>
                <p className={"md:mb-4 lg:mb-6"}>
                    <br/>
                    {lang === "en" ? "Contakt" : "Kontakt"}:<br/>
                    Dr. med. Hendrik Graefe<br/>
                    Lohmühlenstrasse 5<br/>
                    20099 Hamburg<br/>
                    <br/>
                    Mail: <a href={"mailto:info@rhinoplastik-hamburg.de"}
                             className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a><br/>
                </p>
            </div>
            <div className={"flex flex-col col-span-4 col-start-8 p-2 text-gray-400 md:space-y-2"}>
                <h4 className={"text-xl md:text-2xl lg:text-4xl"}>{getTranslation(lang, "footer-legal-title")}</h4>
                <nav className={"flex flex-col"}>
                    <Link href={`/${lang}/impressum`} className={"underline hover:no-underline"}
                          as={`/${lang}/impressum`}>
                        {getTranslation(lang, "footer-legal-imprint")}
                    </Link>
                    <Link href={`/${lang}/datenschutz`} className={"underline hover:no-underline"}
                          as={`/${lang}/datenschutz`}>
                        {getTranslation(lang, "footer-legal-data-security")}
                    </Link>
                    <Link href={`/${lang}/AGB`} className={"underline hover:no-underline"} as={`/${lang}/AGB`}>
                        {getTranslation(lang, "footer-legal-agb")}
                    </Link>
                </nav>
            </div>
            <div className={"col-span-12 flex flex-col p-2 pb-3 space-y-3"}>
                <div className={"flex w-full justify-between max-w-[42rem]"}>
                    <Image className={"w-[45%]"} src={"/assets/RSE-Logo.png"} alt={"RSE"} width={1000}
                           height={200}/>
                    <Image className={"w-[45%]"} src={"/assets/EAFPS-Logo.png"} alt={"EAFPS"} width={800}
                           height={170}/></div>
            </div>
            <div className={"flex flex-col col-span-12"}>
                <div id="medflex-widget-container2"/>
            </div>
        </footer>
    )
}