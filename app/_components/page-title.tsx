import {ReactNode} from "react";

/**
 * Abschnittsüberschriften der Behandlungsseiten: Gold, damit sie sich vom Fließtext abheben,
 * Wörter werden nie getrennt, Größe passt sich auf dem Handy der Breite an.
 */
export const SECTION_TITLE = "text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold text-gold-dark hyphens-manual";

/**
 * Überschrift mit Zusatz in Klammern, z. B. „Häufige Fragen zur Septumplastik (Nasenscheidewandkorrektur)“:
 * Auf dem Handy steht der Klammerzusatz etwas kleiner in einer eigenen Zeile, damit kein Wort getrennt werden muss.
 */
export function TitleWithAddition({text}: { text: string }) {
    const i = text.indexOf(" (");
    if (i < 0) return <>{text}</>;
    return (
        <>
            {text.slice(0, i)}{" "}
            <span className={"block md:inline text-[0.72em] md:text-[1em] mt-1 md:mt-0"}>{text.slice(i + 1)}</span>
        </>
    );
}

/**
 * Seitenüberschrift der Behandlungsseiten: immer linksbündig, Wörter werden nie getrennt.
 * Auf dem Handy wächst die Schrift mit der Bildschirmbreite, sodass auch
 * „Nasenspitzenkorrektur“ in eine Zeile passt. Mehrere Wörter (z. B. Englisch) umbrechen nur an Leerzeichen.
 */
export default function PageTitle({children}: { children: ReactNode }) {
    return (
        <div className={"w-full lg:w-[90%]"}>
            <h1 className={"text-[clamp(1.5rem,7.4vw,2.25rem)] lg:text-5xl font-bold text-left hyphens-manual"}>
                {children}
            </h1>
        </div>
    );
}
