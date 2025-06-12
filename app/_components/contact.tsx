export default function Contact({lang}: { lang: string }) {
    // TODO
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"min-h-[50vh] col-span-12 flex flex-col py-default space-y-3"}>
                <div>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Adresse" : "Address"}</h3>
                    <p className={"text-sm lg:text-base xl:text-lg"}>
                        Dr. med. Hendrik Graefe<br/>
                        Lohmühlenstrasse 5<br/>
                        20099 Hamburg<br/>
                    </p>
                </div>
                <div>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>Mail</h3>
                    <a href={"mailto:info@rhinoplastik-hamburg.de"}
                       className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a>
                </div>
            </div>
        </main>
    )
}