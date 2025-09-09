import DataSecurity from "@/app/_components/datenschutz";
import {datenschutzDe} from "@/public/assets/datenschutz";

export default function Nasenkorrektur() {
    return (
        <DataSecurity dataSecurity={datenschutzDe} lang={"de"}/>
    )
}