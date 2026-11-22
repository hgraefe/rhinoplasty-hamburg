import {impressumDe} from "@/lib/legal/impressum";
import Imprint from "@/app/_components/imprint";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/impressum", "footer-legal-imprint");

export default function Impressum() {
    return (
        <Imprint imprint={impressumDe} lang={"de"}/>
    )
}