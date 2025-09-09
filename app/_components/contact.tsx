import Medflex from "@/app/_components/medflex";
import Link from "next/link";

export default function Contact({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center flex-grow"}>
            <Medflex/>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <div className={"flex flex-col md:flex-row w-full space-y-6 md:space-y-0"}>
                    <div className={"md:w-1/2"}>
                        <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Adresse" : "Address"}</h3>
                        <p className={""}>
                            Dr. med. Hendrik Graefe<br/>
                            Asklepios Klinik St. Georg<br/>
                            Klink für HNO-Heilkunde<br/>
                            Lohmühlenstrasse 5<br/>
                            20099 Hamburg<br/>
                            <br/>
                        </p>
                        <Link className={"text-blue-500 underline hover:no-underline"} target={"_blank"}
                            href={"https://www.google.com/maps/place/Asklepios+Klinik+St.+Georg+-+Hals-Nasen-Ohren-Heilkunde,+Kopf-+und+Halschirurgie,+Plastische+Operationen/@53.5598239,10.0148337,641m/data=!3m2!1e3!5s0x47b18f2ef8b7bdbf:0xbc5aae878268930a!4m6!3m5!1s0x47b18f9d5a79d3a1:0xc8ca2afc6a7c7169!8m2!3d53.5592522!4d10.0174593!16s%2Fg%2F11rq_3dpyl?entry=ttu&g_ep=EgoyMDI1MDkwMy4wIKXMDSoASAFQAw%3D%3D"}>
                            {lang === "de" ? "Anfahrt über Google Maps" : "Directions via Google Maps"}
                        </Link>
                    </div>
                    <div className={"flex flex-col space-y-6 md:w-1/2"}>
                        <div>
                            <h3 className={"text-3xl lg:text-4xl font-bold"}>Mail</h3>
                            <a href={"mailto:info@rhinoplastik-hamburg.de"}
                               className={"text-blue-500 underline hover:no-underline"}>info@rhinoplastik-hamburg.de</a>
                        </div>
                        <div>
                            <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Terminverinbarung über Messenger" : "Appointment through Messenger"}</h3>
                            <p>{lang === "de" ? "(Bitte Seite neu laden, wenn nichts angezeigt wird)" : "(Please refresh page, if nothing is shown)"}</p>
                            <div className={"flex pt-4"}>
                                <div id="medflex-widget-container1"/>
                            </div>
                            <p className={"pt-4"}>
                                {lang === "de" ? (
                                    <>
                                        <span className={"font-bold"}>
                                            Oder telefonisch:<br/>
                                        </span>
                                        <span>
                                            Terminvereinbarung in der HNO-Ambulanz:<br/>
                                            <Link href={"tel:040 181885-2233"}  target={"_blank"}
                                                  className={"text-blue-500 underline hover:no-underline"}>040 181885-2233</Link>
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <span className={"font-bold"}>
                                            Or by phone:<br/>
                                        </span>
                                        <span>
                                            Appointment in the ENT clinic:<br/>
                                            <Link href={"tel:040 181885-2233"}  target={"_blank"}
                                                  className={"text-blue-500 underline hover:no-underline"}>040 181885-2233</Link>
                                        </span>
                                    </>
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}