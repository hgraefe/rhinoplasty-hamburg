import Contact from "@/app/_components/contact";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/kontakt", "home-header-navbar-contact");

export default function Kontakt() {
    return (
        <Contact lang={"de"}/>
    )
}