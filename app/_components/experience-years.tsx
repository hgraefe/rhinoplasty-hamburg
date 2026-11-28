'use client'

import {Fragment, useEffect, useState} from "react";

/** Beginn der operativen Tätigkeit: August 2003. */
const START_MONTH = 8;
const START_YEAR = 2003;

/** Volle Jahre operativer Erfahrung bis heute. */
export function experienceYears(now: Date = new Date()): number {
    return now.getFullYear() - START_YEAR - (now.getMonth() + 1 < START_MONTH ? 1 : 0);
}

/**
 * Ersetzt "{years}" im Text durch die aktuellen Erfahrungsjahre.
 * Wird im Browser neu berechnet, damit die Zahl auch ohne neuen Upload stimmt.
 */
export default function WithExperienceYears({text}: { text: string }) {
    const [years, setYears] = useState(experienceYears);
    useEffect(() => setYears(experienceYears()), []);
    const lines = text.replaceAll("{years}", String(years)).split("\n");
    return (
        <span suppressHydrationWarning>
            {lines.map((line, i) => (
                <Fragment key={i}>{line}{i < lines.length - 1 && <br/>}</Fragment>
            ))}
        </span>
    );
}
