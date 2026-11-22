import {impressumEn} from "@/lib/legal/impressum";
import Imprint from "@/app/_components/imprint";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "/impressum", "footer-legal-imprint");

export default function Impressum() {
    return (
        <Imprint imprint={impressumEn} lang={"en"}/>
    )
}