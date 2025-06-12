import {impressumDe} from "@/public/assets/impressum";
import Imprint from "@/app/_components/imprint";

export default function Impressum() {
    return (
        <Imprint imprint={impressumDe} lang={"de"}/>
    )
}