import type {MetadataRoute} from "next";
import {PAGES, SITE_URL} from "@/app/metadata";

// Wird beim Build als statische sitemap.xml erzeugt
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const url = (lang: string, path: string) => `${SITE_URL}/${lang}${path}/`;
    return PAGES.flatMap(path => (["de", "en"] as const).map(lang => ({
        url: url(lang, path),
        changeFrequency: "monthly" as const,
        priority: path === "" ? 1 : path.startsWith("/nasenkorrektur") || path === "/dr-graefe" ? 0.8 : 0.3,
        alternates: {languages: {de: url("de", path), en: url("en", path)}},
    })));
}
