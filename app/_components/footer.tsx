import Medflex from "@/app/_components/medflex";

export default function Footer({lang}: { lang: string }) {
    return (
        <footer className={"text-light bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center w-full xl:pb-12 xl:pt-20 xl:p-2"}>
            <div className={"flex flex-col col-span-5"}></div>
            <div className={"flex flex-col col-span-5 col-start-8"}>
                <h3 className={"xl:text-4xl font-bold"}>Dr. Graefe</h3>
                <p className={"xl:mb-8"}>
                    <br/>
                    {lang === "en" ? "Contakt" : "Kontakt"}:<br/>
                    Dr. med. Hendrik Graefe<br/>
                    Lohmühlenstrasse 5<br/>
                    20099 Hamburg<br/>
                    <br/>
                    T: <a href={"tel:+491772328055"} className={"text-blue-500 underline"}>+49 177 2328055</a><br/>
                    Mail: <a href={"mailto:info@rhinoplastik-hamburg.de"} className={"text-blue-500 underline"}>info@rhinoplastik-hamburg.de</a><br/>
                </p>
                <Medflex/>
            </div>
        </footer>
    )
}