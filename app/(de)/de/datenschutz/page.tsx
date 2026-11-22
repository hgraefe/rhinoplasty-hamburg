import DataSecurity from "@/app/_components/datenschutz";
import {datenschutzDe} from "@/lib/legal/datenschutz";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "/datenschutz", "footer-legal-data-security");

export default function Nasenkorrektur() {
    return (
        <DataSecurity dataSecurity={datenschutzDe} lang={"de"}/>
    )
}