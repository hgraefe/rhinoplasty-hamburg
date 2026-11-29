import {ReactNode} from "react";

/** Kleine Überzeile mit Strich, z. B. „WERDEGANG“. */
export default function Kicker({children, dark = false}: { children: ReactNode, dark?: boolean }) {
    return (
        // hyphens-manual: keine automatische Silbentrennung (sonst „OH-REN“), Umbruch nur an echten Bindestrichen
        <p className={`!hyphens-manual !text-xs lg:!text-sm uppercase tracking-[0.25em] font-bold !text-left flex items-center gap-3 ${dark ? "text-gold" : "text-gold-dark"}`}>
            <span aria-hidden className={`inline-block h-px w-8 ${dark ? "bg-gold" : "bg-gold-dark/60"}`}/>
            {children}
        </p>
    )
}
