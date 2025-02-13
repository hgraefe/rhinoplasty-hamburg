import {impressumDe} from "@/public/assets/impressum";

export default function Impressum() {
    return (
        <main className={"flex flex-col flex-grow"}>
            <pre>{impressumDe}</pre>
        </main>
    )
}