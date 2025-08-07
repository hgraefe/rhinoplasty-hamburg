import Cards from "@/app/_components/cards";

export default function Nasenkorrektur() {
    return (
        <main className={"flex flex-col flex-grow"}>
            <Cards lang={"en"} cards={[
                {title: "septumplasty", path: "/en/nasenkorrektur/septumplastik"},
                {title: "septorhinoplasty", path: `/en/nasenkorrektur/septorhinoplastik`},
                {title: "nosetip-correction", path: "/en/nasenkorrektur/nasenspitzenkorrektur"},
                {title: "nosespine-correction", path: "/en/nasenkorrektur/nasenrueckenkorrektur"},
                {title: "revisionsoperation", path: `/en/nasenkorrektur/revisionsoperation`}
            ]} title={"nose-correction"}/>
        </main>
    )
}