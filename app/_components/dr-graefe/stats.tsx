'use client'

import CountUp from "react-countup";
import {getDictionaryNumber, getTranslation} from "@/app/util";
import {experienceYears} from "@/app/_components/experience-years";

function fullYearsSince(month: number, year: number): number {
    const now = new Date();
    return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
}

/**
 * Kennzahlen mit hochzählender Animation. Ohne "courses" (z. B. auf der Startseite) werden drei Kacheln gezeigt.
 * tone="light" für helle Bereiche (Kacheln in Champagner), sonst dunkelgrüne Kacheln.
 */
export default function Stats({lang, courses, className = "", tone = "dark"}: {
    lang: string,
    courses?: number,
    className?: string,
    tone?: "dark" | "light",
}) {
    const light = tone === "light";
    const stats = [
        {value: experienceYears(), suffix: "", label: getTranslation(lang, "blue-banner-operative-experience-title")},
        {
            value: getDictionaryNumber(lang, "blue-banner-successful-operations-value"),
            suffix: "+",
            label: getTranslation(lang, "blue-banner-successful-operations-title")
        },
        {value: fullYearsSince(1, 2007), suffix: "", label: getTranslation(lang, "dr-graefe-stat-focus")},
        ...(courses === undefined ? [] : [{value: courses, suffix: "", label: getTranslation(lang, "dr-graefe-stat-courses")}]),
    ];

    return (
        <dl className={`grid gap-px ${light ? "bg-primary/10" : "bg-light/15"} rounded-2xl overflow-hidden ${stats.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"} ${className}`}>
            {stats.map((stat, i) => (
                <div key={i} className={`${light ? "bg-sand" : "bg-primary"} px-4 py-6 lg:px-6 lg:py-8 flex flex-col gap-1`}>
                    <dt className={`${light ? "text-primary/70" : "text-light-sub"} text-sm lg:text-base leading-snug`}>{stat.label}</dt>
                    <dd className={`order-first text-4xl lg:text-5xl xl:text-6xl font-bold ${light ? "text-primary" : "text-light"} tabular-nums`}>
                        <CountUp end={stat.value} suffix={stat.suffix} duration={2.2} separator={lang === "de" ? "." : ","}
                                 enableScrollSpy scrollSpyOnce/>
                    </dd>
                </div>
            ))}
        </dl>
    )
}
