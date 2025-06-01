export default function AboutDrGraefe({lang}: { lang: string }) {
    return (
        <main className={"flex flex-col flex-grow p-default space-y-8"}>
            <h3 className={"text-3xl lg:text-4xl font-bold"}>{lang === "de" ? "Adresse" : "Address"}</h3>
            <p className={"text-sm lg:text-base xl:text-lg"}>
                Dr. med. Hendrik Graefe<br/>
                Lohmühlenstrasse 5<br/>
                20099 Hamburg<br/>
            </p>
            <h3 className={"text-3xl lg:text-4xl font-bold"}>Mail</h3>
            <a href={"mailto:info@rhinoplastik-hamburg.de"}
               className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a>
        </main>
    )
}