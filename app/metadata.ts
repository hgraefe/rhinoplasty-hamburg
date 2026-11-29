import type {Metadata} from "next";
import dictionary from "../dictionary.json";

export const SITE_URL = "https://rhinoplasty-hamburg.de";
export const OG_IMAGE = "/og-image.jpg";

const dict = dictionary as Record<string, Record<string, string>>;

type Lang = "de" | "en";

/** Alle Seiten (Pfad ohne Sprachpräfix) – auch Grundlage für die Sitemap. */
export const PAGES = [
    "",
    "/nasenkorrektur",
    "/nasenkorrektur/septumplastik",
    "/nasenkorrektur/septorhinoplastik",
    "/nasenkorrektur/nasenspitzenkorrektur",
    "/nasenkorrektur/nasenrueckenkorrektur",
    "/nasenkorrektur/revisionsoperation",
    "/dr-graefe",
    "/ablauf",
    "/kontakt",
    "/impressum",
    "/datenschutz",
] as const;

/**
 * Eigene Beschreibung je Seite (Google zeigt sie im Suchergebnis, ca. 120–160 Zeichen).
 * Fehlt eine Seite hier, wird die allgemeine Beschreibung verwendet.
 */
const DESCRIPTIONS: Record<string, Record<Lang, string>> = {
    "": {
        de: "Rhinoplastik in Hamburg bei Dr. med. Hendrik Graefe, Leitender Oberarzt HNO an der Asklepios Klinik St. Georg: funktionelle und ästhetische Nasenchirurgie.",
        en: "Rhinoplasty in Hamburg with Dr. med. Hendrik Graefe, Senior Consultant ENT at Asklepios Klinik St. Georg: functional and aesthetic nasal surgery.",
    },
    "/nasenkorrektur": {
        de: "Nasenkorrektur in Hamburg: Septumplastik, Septorhinoplastik, Nasenspitzen- und Nasenrückenkorrektur sowie Revisionsoperationen bei Dr. Graefe.",
        en: "Nose correction in Hamburg: septumplasty, septorhinoplasty, nasal tip and nasal bridge correction and revision surgery with Dr. Graefe.",
    },
    "/nasenkorrektur/septumplastik": {
        de: "Septumplastik in Hamburg: Begradigung der Nasenscheidewand für freie Nasenatmung – ohne Tamponaden. Ablauf, Dauer und häufige Fragen.",
        en: "Septumplasty in Hamburg: straightening the nasal septum for free nasal breathing – without nasal packing. Procedure, duration and FAQ.",
    },
    "/nasenkorrektur/septorhinoplastik": {
        de: "Septorhinoplastik in Hamburg: Atmung und Ästhetik in einer Operation – strukturelle und Preservation-Techniken, Piezo-Ultraschall, häufige Fragen.",
        en: "Septorhinoplasty in Hamburg: breathing and aesthetics in one operation – structural and preservation techniques, piezo ultrasound, FAQ.",
    },
    "/nasenkorrektur/nasenspitzenkorrektur": {
        de: "Nasenspitzenkorrektur in Hamburg: zu breite, runde oder hängende Nasenspitze präzise formen. Techniken, Heilung und Kosten im Überblick.",
        en: "Nasal tip correction in Hamburg: precisely reshaping a wide, round or drooping nasal tip. Techniques, healing and costs at a glance.",
    },
    "/nasenkorrektur/nasenrueckenkorrektur": {
        de: "Nasenrückenkorrektur in Hamburg: Höckernase, Sattelnase oder unebener Nasenrücken – schonend mit Piezo-Technik und Preservation-Rhinoplastik.",
        en: "Nasal bridge correction in Hamburg: hump nose, saddle nose or an uneven bridge – gently treated with piezo technology and preservation rhinoplasty.",
    },
    "/nasenkorrektur/revisionsoperation": {
        de: "Revisionsoperation der Nase in Hamburg: Korrektur nach Voroperationen mit Knorpel aus Nasenscheidewand, Ohr oder Rippe. Risiken und häufige Fragen.",
        en: "Revision rhinoplasty in Hamburg: correction after previous surgery using cartilage from the septum, ear or rib. Risks and frequently asked questions.",
    },
    "/dr-graefe": {
        de: "Dr. med. Hendrik Graefe: HNO-Facharzt und Leitender Oberarzt an der Asklepios Klinik St. Georg Hamburg, seit 2007 Schwerpunkt Nasenchirurgie.",
        en: "Dr. med. Hendrik Graefe: ENT specialist and Senior Consultant at Asklepios Klinik St. Georg Hamburg, focused on nasal surgery since 2007.",
    },
    "/ablauf": {
        de: "Ablauf einer Nasenoperation in Hamburg: von der Erstvorstellung über OP-Tag und Klinikaufenthalt bis zur Nachsorge und zum Endergebnis.",
        en: "How nose surgery works in Hamburg: from the first consultation through the day of surgery and hospital stay to aftercare and the final result.",
    },
    "/kontakt": {
        de: "Kontakt zu Dr. Graefe: Termin in der HNO-Ambulanz der Asklepios Klinik St. Georg, Lohmühlenstraße 5, Hamburg – per Telefon, E-Mail oder Messenger.",
        en: "Contact Dr. Graefe: appointments at the ENT outpatient clinic of Asklepios Klinik St. Georg, Lohmühlenstraße 5, Hamburg – by phone, email or messenger.",
    },
    "/impressum": {
        de: "Impressum der Website rhinoplasty-hamburg.de von Dr. med. Hendrik Graefe, Hamburg.",
        en: "Legal notice of rhinoplasty-hamburg.de, the website of Dr. med. Hendrik Graefe, Hamburg.",
    },
    "/datenschutz": {
        de: "Datenschutzerklärung der Website rhinoplasty-hamburg.de von Dr. med. Hendrik Graefe.",
        en: "Privacy policy of rhinoplasty-hamburg.de, the website of Dr. med. Hendrik Graefe.",
    },
};

const SITE_NAME: Record<Lang, string> = {
    de: "Rhinoplastik Hamburg – Dr. Graefe",
    en: "Rhinoplasty Hamburg – Dr. Graefe",
};

/** Basis-Metadaten für das Layout einer Sprache. */
export function layoutMetadata(lang: Lang): Metadata {
    return {
        metadataBase: new URL(SITE_URL),
        title: {default: dict["home-hero-title"][lang], template: `%s | ${SITE_NAME[lang]}`},
        description: DESCRIPTIONS[""][lang],
        authors: [{name: "Dr. med. Hendrik Graefe"}],
        openGraph: {
            type: "website",
            siteName: SITE_NAME[lang],
            locale: lang === "de" ? "de_DE" : "en_US",
            images: [{url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME[lang]}],
        },
        twitter: {card: "summary_large_image"},
    };
}

/**
 * Metadaten für eine einzelne Seite.
 * @param path Pfad ohne Sprachpräfix, z. B. "/nasenkorrektur/septumplastik" ("" für die Startseite)
 * @param titleKey Schlüssel in dictionary.json für den Seitentitel (weglassen für die Startseite)
 */
export function pageMetadata(lang: Lang, path: string, titleKey?: string): Metadata {
    const url = (l: string) => `/${l}${path}/`;
    // Startseite und Arzt-Seite: eigener vollständiger Titel ohne Vorlage (sonst stünde „Dr. Graefe“ doppelt)
    const title = path === "/dr-graefe"
        ? {absolute: lang === "de" ? "Dr. med. Hendrik Graefe – HNO-Facharzt & Nasenchirurgie in Hamburg" : "Dr. med. Hendrik Graefe – ENT Specialist & Nasal Surgery in Hamburg"}
        : titleKey
            ? dict[titleKey][lang].replace(/\n/g, " ")
            : {absolute: `${dict["home-hero-title"][lang]} – Dr. med. Hendrik Graefe`};
    const description = (DESCRIPTIONS[path] ?? DESCRIPTIONS[""])[lang];
    const ogTitle = typeof title === "string" ? `${title} | ${SITE_NAME[lang]}` : title.absolute;
    return {
        title,
        description,
        alternates: {
            canonical: url(lang),
            languages: {de: url("de"), en: url("en"), "x-default": url("de")},
        },
        openGraph: {
            type: "website",
            siteName: SITE_NAME[lang],
            locale: lang === "de" ? "de_DE" : "en_US",
            url: url(lang),
            title: ogTitle,
            description,
            images: [{url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME[lang]}],
        },
        twitter: {card: "summary_large_image", title: ogTitle, description},
    };
}
