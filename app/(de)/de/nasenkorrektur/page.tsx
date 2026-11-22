import Cards from "@/app/_components/cards";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/nasenkorrektur", "home-header-navbar-nose-correction");

export default function Nasenkorrektur() {
    return (
        <main className={"flex flex-col flex-grow"}>
            <Cards lang={"de"} cards={[
                {title: "septumplasty", path: "/de/nasenkorrektur/septumplastik"},
                {title: "septorhinoplasty", path: `/de/nasenkorrektur/septorhinoplastik`},
                {title: "nosetip-correction", path: "/de/nasenkorrektur/nasenspitzenkorrektur"},
                {title: "nosespine-correction", path: "/de/nasenkorrektur/nasenrueckenkorrektur"},
                {title: "revisionsoperation", path: `/de/nasenkorrektur/revisionsoperation`}
            ]} title={"nose-correction"} asPageTitle/>
        </main>
    )
}