import Septumplasty from "@/app/_components/septumplasty";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "/nasenkorrektur/septumplastik", "home-header-navbar-nose-correction-septumplasty");

export default function Septumplastik() {
    return (
        <Septumplasty lang={"en"}/>
    )
}