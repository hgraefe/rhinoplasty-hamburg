import DataSecurity from "@/app/_components/datenschutz";
import {datenschutzEn} from "@/lib/legal/datenschutz";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "/datenschutz", "footer-legal-data-security");

export default function Nasenkorrektur() {
    return (
        <DataSecurity dataSecurity={datenschutzEn} lang={"en"}/>
    )
}