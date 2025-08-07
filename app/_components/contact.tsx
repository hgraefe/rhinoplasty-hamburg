import Medflex from "@/app/_components/medflex";

export default function Contact({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center flex-grow"}>
            <Medflex/>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <div className={"lg:flex w-full"}>
                    <div className={"w-1/2"}>
                        <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Adresse" : "Address"}</h3>
                        <p className={"text-sm lg:text-base xl:text-lg"}>
                            Dr. med. Hendrik Graefe<br/>
                            Asklepios Klinik St. Georg<br/>
                            Klink für HNO-Heilkunde<br/>
                            Lohmühlenstrasse 5<br/>
                            20099 Hamburg<br/>
                            <br/>
                            {lang === "de" ? "Terminvereinbarung in der HNO-Ambulanz: 040 181885-2233" : "Appointment in the ENT clinic: 040 181885-2233"}
                        </p>
                    </div>
                    <div className={"w-1/2 space-y-3"}>
                        <div>
                            <h3 className={"text-3xl lg:text-4xl font-bold"}>Mail</h3>
                            <a href={"mailto:info@rhinoplastik-hamburg.de"}
                               className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a>
                        </div>
                        <div>
                            <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Chat Kontakt" : "Chat Contact"}</h3>
                            <div className={"flex pt-4"}>
                                <div id="medflex-widget-container1"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}