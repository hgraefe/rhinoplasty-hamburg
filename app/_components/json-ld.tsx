import {getText} from "@/app/util";
import {OG_IMAGE, SITE_URL} from "@/app/metadata";

// Strukturierte Daten (schema.org) für Google und KI-Suchmaschinen

function JsonLd({data}: { data: object }) {
    // "<" maskieren, damit der Inhalt das Script-Tag nicht beenden kann
    return <script type="application/ld+json"
                   dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}}/>;
}

const ADDRESS = {
    "@type": "PostalAddress",
    streetAddress: "Lohmühlenstraße 5",
    postalCode: "20099",
    addressLocality: "Hamburg",
    addressCountry: "DE",
};

const HOSPITAL = {
    "@type": "Hospital",
    "@id": `${SITE_URL}/#hospital`,
    name: "Asklepios Klinik St. Georg",
    department: {"@type": "MedicalOrganization", name: "Klinik für HNO-Heilkunde"},
    address: ADDRESS,
    url: "https://www.asklepios.com/hamburg/sankt-georg/",
};

const PROCEDURES = {
    de: ["Septumplastik", "Septorhinoplastik", "Nasenspitzenkorrektur", "Nasenrückenkorrektur", "Revisionsoperation der Nase"],
    en: ["Septumplasty", "Septorhinoplasty", "Nasal tip correction", "Nasal bridge correction", "Revision rhinoplasty"],
};

/** Arzt, Klinik und Website – auf jeder Seite (im Layout eingebunden). */
export function SiteJsonLd({lang}: { lang: "de" | "en" }) {
    const de = lang === "de";
    return <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: "Dr. med. Hendrik Graefe",
                honorificPrefix: "Dr. med.",
                givenName: "Hendrik",
                familyName: "Graefe",
                jobTitle: de ? "Leitender Oberarzt, Facharzt für Hals-Nasen-Ohren-Heilkunde" : "Senior Consultant, ENT specialist",
                image: `${SITE_URL}/assets/graefe-portrait-v2.webp`,
                url: `${SITE_URL}/${lang}/dr-graefe/`,
                worksFor: {"@id": `${SITE_URL}/#hospital`},
                alumniOf: {"@type": "CollegeOrUniversity", name: "Universität zu Lübeck"},
                knowsAbout: [...PROCEDURES[lang], de ? "Rhinoplastik" : "Rhinoplasty", "Preservation Rhinoplasty"],
                memberOf: [
                    {"@type": "Organization", name: "Rhinoplasty Society of Europe"},
                    {"@type": "Organization", name: "European Academy of Facial Plastic Surgery (EAFPS)"},
                ],
                sameAs: ["https://www.instagram.com/dr.hendrikgraefe/"],
            },
            {
                "@type": "Physician",
                "@id": `${SITE_URL}/#physician`,
                name: "Dr. med. Hendrik Graefe – " + (de ? "Rhinoplastik Hamburg" : "Rhinoplasty Hamburg"),
                url: `${SITE_URL}/${lang}/`,
                image: `${SITE_URL}${OG_IMAGE}`,
                logo: `${SITE_URL}/assets/logo-graefe-dark-v2.webp`,
                description: de
                    ? "Funktionelle und ästhetische Nasenchirurgie in Hamburg: Septumplastik, Septorhinoplastik, Nasenspitzen- und Nasenrückenkorrektur sowie Revisionsoperationen."
                    : "Functional and aesthetic nasal surgery in Hamburg: septumplasty, septorhinoplasty, nasal tip and nasal bridge correction and revision surgery.",
                medicalSpecialty: ["Otolaryngologic", "PlasticSurgery"],
                availableService: PROCEDURES[lang].map(name => ({"@type": "MedicalProcedure", name})),
                address: ADDRESS,
                telephone: "+49 40 181885-2233",
                email: "info@rhinoplasty-hamburg.de",
                areaServed: {"@type": "City", name: "Hamburg"},
                knowsLanguage: ["de", "en"],
                hospitalAffiliation: {"@id": `${SITE_URL}/#hospital`},
                employee: {"@id": `${SITE_URL}/#person`},
                sameAs: ["https://www.instagram.com/dr.hendrikgraefe/"],
            },
            HOSPITAL,
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: de ? "Rhinoplastik Hamburg – Dr. Graefe" : "Rhinoplasty Hamburg – Dr. Graefe",
                inLanguage: ["de", "en"],
                publisher: {"@id": `${SITE_URL}/#physician`},
            },
        ],
    }}/>;
}

/** Häufige Fragen einer Seite als FAQPage, z. B. prefix "septumplasty-section-2" mit count 4. */
export function FaqJsonLd({lang, prefix, count}: { lang: string, prefix: string, count: number }) {
    const entries = Array.from({length: count}, (_, i) => ({
        "@type": "Question",
        name: getText(lang, `${prefix}-question-${i + 1}`),
        acceptedAnswer: {"@type": "Answer", text: getText(lang, `${prefix}-answer-${i + 1}`)},
    }));
    return <JsonLd data={{"@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: entries}}/>;
}
