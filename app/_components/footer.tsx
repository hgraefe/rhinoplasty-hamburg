import Medflex from "@/app/_components/medflex";
import {getTranslation} from "@/app/util";
import Link from "next/link";

export default function Footer({lang}: { lang: string }) {
    return (
        <footer
            className={"text-light bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center xl:pb-12 xl:pt-20"}>
            <div className={"flex flex-col col-span-5 xl:p-2"}>
                <h3 className={"xl:text-4xl font-bold"}>Dr. Graefe</h3>
                <p className={"xl:mb-8"}>
                    <br/>
                    {lang === "en" ? "Contakt" : "Kontakt"}:<br/>
                    Dr. med. Hendrik Graefe<br/>
                    Lohmühlenstrasse 5<br/>
                    20099 Hamburg<br/>
                    <br/>
                    Mail: <a href={"mailto:info@rhinoplastik-hamburg.de"}
                             className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a><br/>
                </p>
                <Medflex/>
            </div>
            <div className={"flex flex-col col-span-3 col-start-10 xl:p-2 text-gray-400 xl:space-y-2"}>
                <h4 className={"xl:text-2xl"}>{getTranslation(lang, "footer-legal-title")}</h4>
                <nav className={"flex flex-col"}>
                    <Link href={`/${lang}/impressum`} className={"underline hover:no-underline"}>
                        {getTranslation(lang, "footer-legal-imprint")}
                    </Link>
                    <Link href={`/${lang}/datenschutz`} className={"underline hover:no-underline"}>
                        {getTranslation(lang, "footer-legal-data-security")}
                    </Link>
                    <Link href={`/${lang}/AGB`} className={"underline hover:no-underline"}>
                        {getTranslation(lang, "footer-legal-agb")}
                    </Link>
                </nav>
            </div>
        </footer>
    )
}