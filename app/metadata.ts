import type {Metadata} from "next";
import dictionary from "../dictionary.json";

export const SITE_URL = "https://rhinoplasty-hamburg.de";

const dict = dictionary as Record<string, Record<string, string>>;

const DESCRIPTION: Record<string, string> = {
    de: "Ihr Rhinoplastik Chirurg in Hamburg. Dr. Graefe ist auf Nasenkorrekturen spezialisiert und bietet individuelle Beratung und Behandlungen an.",
    en: "Your Rhinoplasty Surgeon in Hamburg. Dr. Graefe specializes in nose corrections and offers personalized consultations and treatments.",
};

/** Basis-Metadaten für das Layout einer Sprache. */
export function layoutMetadata(lang: "de" | "en"): Metadata {
    const siteTitle = dict["home-hero-title"][lang];
    return {
        metadataBase: new URL(SITE_URL),
        title: {default: siteTitle, template: `%s | ${siteTitle}`},
        description: DESCRIPTION[lang],
    };
}

/**
 * Metadaten für eine einzelne Seite.
 * @param path Pfad ohne Sprachpräfix, z. B. "/nasenkorrektur/septumplastik" ("" für die Startseite)
 * @param titleKey Schlüssel in dictionary.json für den Seitentitel (weglassen für die Startseite)
 */
export function pageMetadata(lang: "de" | "en", path: string, titleKey?: string): Metadata {
    const url = (l: string) => `/${l}${path}/`;
    return {
        ...(titleKey ? {title: dict[titleKey][lang].replace(/\n/g, " ")} : {}),
        alternates: {
            canonical: url(lang),
            languages: {de: url("de"), en: url("en"), "x-default": url("de")},
        },
    };
}
