import {impressumEn} from "@/public/assets/impressum";
import Imprint from "@/app/_components/imprint";

export default function Impressum() {
    return (
        <Imprint imprint={impressumEn} lang={"en"}/>
    )
}