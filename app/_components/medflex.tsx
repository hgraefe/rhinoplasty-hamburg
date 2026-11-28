'use client'

import {useEffect, useRef, useSyncExternalStore} from "react";
import Link from "next/link";
import {MessageCircle} from "lucide-react";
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

function revokeConsent() {
    consentInMemory = false;
    try {
        localStorage.removeItem(CONSENT_KEY);
    } catch {
        // ignorieren
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
}

/**
 * Zeigt auf der Datenschutzseite, ob der Medflex-Einwilligung zugestimmt wurde,
 * und erlaubt den Widerruf mit einem Klick (Art. 7 Abs. 3 DSGVO).
 */
export function MedflexConsentStatus({lang}: { lang: string }) {
    const consent = useSyncExternalStore(subscribe, readConsent, () => false);
    const de = lang === "de";
    return (
        <div className={"rounded-2xl border border-primary/15 bg-white/60 p-5 lg:p-6 space-y-3 max-w-2xl"}>
            <h2 className={"text-xl lg:text-2xl font-bold"}>
                {de ? "Ihre Einwilligung für Medflex" : "Your consent for Medflex"}
            </h2>
            <p className={"!text-left"} aria-live={"polite"}>
                {consent
                    ? (de ? "Sie haben dem Laden des Medflex-Widgets zugestimmt. Sie können diese Einwilligung hier jederzeit widerrufen."
                        : "You have consented to loading the Medflex widget. You can withdraw this consent here at any time.")
                    : (de ? "Sie haben dem Laden des Medflex-Widgets derzeit nicht zugestimmt. Es werden keine Daten an Medflex übertragen."
                        : "You have not currently consented to loading the Medflex widget. No data is sent to Medflex.")}
            </p>
            {consent && (
                <button type={"button"} onClick={() => {
                    revokeConsent();
                    // Bereits geladenes Medflex-Script vollständig entfernen
                    window.location.reload();
                }} className={"btn btn-sm btn-dark"}>
                    {de ? "Einwilligung widerrufen" : "Withdraw consent"}
                </button>
            )}
        </div>
    );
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
export default function MedflexWidget({type, lang, tone = "dark"}: { type: "small" | "medium", lang: string, tone?: "dark" | "light" }) {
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
                <div className={"space-y-4 max-w-sm"}>
                    <p className={"!text-sm !text-left !leading-relaxed opacity-80"}>
                        {getTranslation(lang, "medflex-consent-text")}
                    </p>
                    <div className={"flex flex-wrap items-center gap-x-5 gap-y-3"}>
                        <button type={"button"} onClick={giveConsent} className={`btn btn-sm !py-2 ${tone === "light" ? "btn-dark" : "btn-light"}`}>
                            <MessageCircle aria-hidden className={"size-4"}/>
                            {getTranslation(lang, "medflex-consent-button")}
                        </button>
                        <Link href={`/${lang}/datenschutz`}
                              className={"text-xs lg:text-sm opacity-70 underline decoration-current/30 underline-offset-4 hover:opacity-100 transition-opacity"}>
                            {getTranslation(lang, "medflex-privacy-link")}
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}
