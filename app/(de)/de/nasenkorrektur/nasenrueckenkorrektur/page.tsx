import NoseSpineCorrection from "@/app/_components/nose-spine-correction";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/nasenkorrektur/nasenrueckenkorrektur", "home-header-navbar-nose-correction-nosespine-correction");

export default function NasenrueckenKorrektur() {
    return (
        <NoseSpineCorrection lang={"de"}/>
    )
}