import {impressumEn} from "@/public/assets/impressum";

export default function Impressum() {
    return (
        <main className={"flex flex-col flex-grow"}>
            <pre>{impressumEn}</pre>
        </main>
    )
}