import DataSecurity from "@/app/_components/datenschutz";
import {datenschutzEn} from "@/public/assets/datenschutz";

export default function Nasenkorrektur() {
    return (
        <DataSecurity dataSecurity={datenschutzEn} lang={"en"}/>
    )
}