import {ReactNode} from "react";

/** Kleine Überzeile mit Strich, z. B. „WERDEGANG“. */
export default function Kicker({children, dark = false}: { children: ReactNode, dark?: boolean }) {
    return (
        <p className={`!text-xs lg:!text-sm uppercase tracking-[0.25em] font-bold !text-left flex items-center gap-3 ${dark ? "text-light-sub" : "text-primary/60"}`}>
            <span aria-hidden className={`inline-block h-px w-8 ${dark ? "bg-light-sub" : "bg-primary/40"}`}/>
            {children}
        </p>
    )
}
