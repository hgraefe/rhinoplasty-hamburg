import type {MetadataRoute} from "next";
import {SITE_URL} from "@/app/metadata";

// Wird beim Build als statische robots.txt erzeugt. Alle Suchmaschinen und KI-Crawler sind erlaubt.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [{userAgent: "*", allow: "/"}],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
