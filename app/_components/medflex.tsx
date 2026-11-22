'use client'

import {useEffect, useRef, useSyncExternalStore} from "react";
import Link from "next/link";
import {getTranslation} from "@/app/util";

const SCRIPT_SRC = "https://arzt.medflex.de/kontakt/widget/v2.js";
const WIDGET_HREF = "https://arzt.medflex.de/kontakt/hno/hamburg/dr-hendrik-graefe/wfsxyt";
const CONSENT_KEY = "medflex-consent";
const CONSENT_EVENT = "medflex-consent-change";

// Fallback, falls localStorage nicht verfügbar ist (z. B. privater Modus)
let consentInMemory = false;

function readConsent(): boolean {
    if (consentInMemory) return true;
    try {
        return localStorage.getItem(CONSENT_KEY) === "true";
    } catch {
        return false;
    }
}

function subscribe(callback: () => void) {
    window.addEventListener(CONSENT_EVENT, callback);
    window.addEventListener("storage", callback);
    return () => {
        window.removeEventListener(CONSENT_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}

function giveConsent() {
    consentInMemory = true;
    try {
        localStorage.setItem(CONSENT_KEY, "true");
    } catch {
        // ignorieren – Einwilligung gilt dann nur für diesen Seitenaufruf
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
}

function ensureScriptLoaded() {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
}

/**
 * Medflex-Widget mit Zwei-Klick-Lösung: Das externe Script wird erst nach
 * ausdrücklicher Einwilligung geladen. Das Widget wird bei jedem Mounten neu
 * eingefügt, funktioniert also auch nach clientseitiger Navigation.
 */
export default function MedflexWidget({type, lang}: { type: "small" | "medium", lang: string }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const consent = useSyncExternalStore(subscribe, readConsent, () => false);

    useEffect(() => {
        const container = containerRef.current;
        if (!consent || !container) return;

        ensureScriptLoaded();
        const widget = document.createElement("medflex-widget");
        widget.setAttribute("type", type);
        widget.setAttribute("href", WIDGET_HREF);
        container.appendChild(widget);

        return () => widget.remove();
    }, [consent, type]);

    return (
        <div>
            <div ref={containerRef}/>
            {!consent && (
                <div className={"space-y-2 max-w-md"}>
                    <p className={"!text-sm !text-left"}>
                        {getTranslation(lang, "medflex-consent-text")}{" "}
                        <Link href={`/${lang}/datenschutz`} className={"underline hover:no-underline"}>
                            {getTranslation(lang, "footer-legal-data-security")}
                        </Link>
                    </p>
                    <button type={"button"} onClick={giveConsent}
                            className={"px-4 py-1 rounded-2xl border border-current hover:opacity-80"}>
                        {getTranslation(lang, "medflex-consent-button")}
                    </button>
                </div>
            )}
        </div>
    )
}
