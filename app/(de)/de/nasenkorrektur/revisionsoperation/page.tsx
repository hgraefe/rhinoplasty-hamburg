import RevisionSurgery from "@/app/_components/revision-surgery";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/nasenkorrektur/revisionsoperation", "home-header-navbar-nose-correction-revisionsoperation");

export default function Nasennachkorrektur() {
    return (
        <RevisionSurgery lang={"de"}/>
    )
}