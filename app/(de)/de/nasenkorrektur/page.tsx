import Cards from "@/app/_components/cards";

export default function Nasenkorrektur() {
    return (
        <main className={"flex flex-col flex-grow"}>
            <Cards lang={"de"} cards={[
                {title: "septumplasty", path: "/de/nasenkorrektur/septumplastik"},
                {title: "nosetip-correction", path: "/de/nasenkorrektur/nasenspitzenkorrektur"},
                {title: "nosespine-correction", path: "/de/nasenkorrektur/nasenrueckenkorrektur"},
                {title: "septorhinoplasty", path: `/de/nasenkorrektur/septorhinoplastik`},
                {title: "nose-recorrection", path: `/de/nasenkorrektur/nasennachkorrektur`}
            ]} title={"nose-correction"}/>
        </main>
    )
}