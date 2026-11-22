import NoseTipCorrection from "@/app/_components/nose-tip-correction";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/nasenkorrektur/nasenspitzenkorrektur", "home-header-navbar-nose-correction-nosetip-correction");

export default function Nasenspitzenkorrektur() {
    return (
        <NoseTipCorrection lang={"de"}/>
    )
}