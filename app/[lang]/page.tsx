import Link from "next/link";

export default async function Home({params}: Readonly<{ params: Promise<{ lang: string }> }>) {
    const lang = (await params).lang;
    return (
        <main className={""}>
            <section
                className={"bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center xl:h-[calc(100vh-5rem)] relative overflow-hidden text-light"}>
                <div
                    className={"z-20 col-start-2 col-span-6 size-full flex flex-col justify-center xl:space-y-6 pb-20"}>
                    <h2 className={"text-5xl font-bold"}>Rhinoplastik für Hamburg</h2>
                    <p className={"w-[80%]"}>
                        Als etabliertes Institut für Filler, Hyaluron und Botox®-Kurse in Berlin widmet sich die MIA
                        Akademie der Förderung der fachlichen Kompetenz und dem Verständnis für minimalinvasive
                        ästhetische Verfahren.
                    </p>
                    <p>
                        <Link href={"#"} className={"font-bold underline hover:no-underline xl:pt-3 w-auto"}>
                            Erfahren Sie mehr
                        </Link>
                    </p>
                </div>
                <div className={"absolute inset-0 z-10 flex justify-center items-end"}>
                    <div className={"xl:w-[921px] xl:h-[921px] relative xl:-right-[28rem]"}
                         style={{
                             backgroundImage: "url('/hero-stock.png')",
                             backgroundSize: "cover",
                             backgroundPosition: "center"
                         }}/>
                </div>
                <div className={"absolute inset-0 flex justify-center items-center"}>
                    <div className={"xl:w-[1440px] xl:h-[1024px]"}
                         style={{
                             backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 1024%22 fill=%22none%22%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22%23040827%22/%3E%3Cpath d=%22M0 0H1440V1024H0V0Z%22 fill=%22url(%23paint0_radial_11_18)%22 fill-opacity=%220.2%22/%3E%3Cdefs%3E%3CradialGradient id=%22paint0_radial_11_18%22 cx=%220%22 cy=%220%22 r=%221%22 gradientUnits=%22userSpaceOnUse%22 gradientTransform=%22translate(477 522) rotate(48.669) scale(668.525 940.114)%22%3E%3Cstop offset=%220.265%22 stop-color=%22%230F23C0%22 stop-opacity=%220.7%22/%3E%3Cstop offset=%220.65%22 stop-color=%22%23040827%22 stop-opacity=%220.3%22/%3E%3Cstop offset=%220.845%22 stop-color=%22%23040827%22/%3E%3C/radialGradient%3E%3C/defs%3E%3C/svg%3E')",
                             backgroundSize: "cover",
                             backgroundPosition: "center"
                         }}/>
                </div>
            </section>
        </main>
    );
}