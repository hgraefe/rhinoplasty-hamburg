import Medflex from "@/app/_components/medflex";
import {getTranslation} from "@/app/util";
import Link from "next/link";
import Image from "next/image";

export default function Footer({lang}: { lang: string }) {
    return (
        <footer
            className={"text-light bg-primary grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center pb-10 pt-8 md:pt-12"}>
            <Medflex/>
            <div className={"flex flex-col col-span-12 md:col-span-5 p-2"}>
                <h3 className={"text-xl md:text-2xl lg:text-4xl font-bold"}>Dr. med. Graefe</h3>
                <p className={"md:mb-4 lg:mb-6"}>
                    <br/>
                    {lang === "en" ? "Contakt" : "Kontakt"}:<br/>
                    Dr. med. Hendrik Graefe<br/>
                    Klinik für HNO-Heilkunde<br/>
                    Asklepios Klinik St. Georg<br/>
                    Lohmühlenstrasse 5<br/>
                    20099 Hamburg<br/>
                    <br/>
                    Mail: <a href={"mailto:info@rhinoplastik-hamburg.de"}
                             className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a><br/>
                </p>

                <div className={"flex pt-4"}>
                    <div id="medflex-widget-container2"/>
                </div>
            </div>
            <div
                className={"flex space-x-12 justify-between col-span-12 md:justify-start md:space-x-0 md:flex-col md:col-span-4 md:col-start-8 p-2 text-gray-400 md:space-y-2"}>
                <div>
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
                    </nav>
                </div>
                <div className={"flex flex-col space-y-4 md:pt-4"}>
                    <Link href={"https://rhinoplastysociety.eu/"} target={"_blank"}>
                        <Image className={"w-[100%]"} src={"/assets/RSE-Logo.png"} alt={"RSE"} width={1000}
                               height={200}/>
                    </Link>
                    <Link href={"https://eafps.org/"} target={"_blank"}>
                        <Image className={"w-[100%]"} src={"/assets/EAFPS-Logo.png"} alt={"EAFPS"} width={800}
                               height={170}/>
                    </Link>
                </div>
            </div>
        </footer>
    )
}