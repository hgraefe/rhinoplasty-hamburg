import MedflexWidget from "@/app/_components/medflex";
import {getTranslation} from "@/app/util";

const MAPS_URL = "https://www.google.com/maps/place/Asklepios+Klinik+St.+Georg+-+Hals-Nasen-Ohren-Heilkunde,+Kopf-+und+Halschirurgie,+Plastische+Operationen/@53.5598239,10.0148337,641m/data=!3m2!1e3!5s0x47b18f2ef8b7bdbf:0xbc5aae878268930a!4m6!3m5!1s0x47b18f9d5a79d3a1:0xc8ca2afc6a7c7169!8m2!3d53.5592522!4d10.0174593!16s%2Fg%2F11rq_3dpyl";

export default function Contact({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center flex-grow"}>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <h1 className={"sr-only"}>{getTranslation(lang, "home-header-navbar-contact")}</h1>
                <div className={"flex flex-col md:flex-row w-full space-y-6 md:space-y-0"}>
                    <div className={"md:w-1/2"}>
                        <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "contact-address-title")}</h2>
                        <p>
                            Dr. med. Hendrik Graefe<br/>
                            Asklepios Klinik St. Georg<br/>
                            {getTranslation(lang, "address-department")}<br/>
                            Lohmühlenstrasse 5<br/>
                            20099 Hamburg<br/>
                            <br/>
                        </p>
                        <a className={"text-blue-500 underline hover:no-underline"} target={"_blank"}
                           rel={"noopener noreferrer"} href={MAPS_URL}>
                            {getTranslation(lang, "contact-directions")}
                        </a>
                    </div>
                    <div className={"flex flex-col space-y-6 md:w-1/2"}>
                        <div>
                            <h2 className={"text-3xl lg:text-4xl font-bold"}>Mail</h2>
                            <a href={"mailto:info@rhinoplasty-hamburg.de"}
                               className={"text-blue-500 underline hover:no-underline"}>info@rhinoplasty-hamburg.de</a>
                        </div>
                        <div>
                            <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "contact-messenger-title")}</h2>
                            <div className={"flex pt-4"}>
                                <MedflexWidget type={"small"} lang={lang}/>
                            </div>
                            <p className={"pt-4"}>
                                <span className={"font-bold"}>
                                    {getTranslation(lang, "contact-phone-title")}<br/>
                                </span>
                                <span>
                                    {getTranslation(lang, "contact-phone-text")}<br/>
                                    <a href={"tel:+49401818852233"}
                                       className={"text-blue-500 underline hover:no-underline"}>040 181885-2233</a>
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
