import CurriculumVitae from "@/app/_components/curriculum-vitae";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "/dr-graefe", "home-header-navbar-curriculum-vitae");

export default function DrGraefe() {
    return (
        <CurriculumVitae lang={"en"}/>
    )
}