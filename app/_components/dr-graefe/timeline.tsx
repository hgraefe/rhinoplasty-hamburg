'use client'

import {ReactNode, useEffect, useRef, useState} from "react";
import Reveal from "@/app/_components/reveal";
import {cn} from "@/lib/utils";

export type TimelineEntry = { year: string, items: ReactNode[] };

/**
 * Kompakte vertikale Zeitleiste: Linie links, Jahr und Text nebeneinander.
 * Die Linie füllt sich beim Scrollen.
 */
export default function Timeline({entries}: { entries: TimelineEntry[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const rect = el.getBoundingClientRect();
            const start = window.innerHeight * 0.75;
            const value = (start - rect.top) / rect.height;
            setProgress(Math.min(1, Math.max(0, value)));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, {passive: true});
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <ol ref={ref} className={"relative"}>
            {/* Linie */}
            <div aria-hidden className={"absolute top-1 bottom-1 left-[0.4rem] w-px -translate-x-1/2 bg-primary/15"}>
                <div className={"w-full origin-top bg-gold-dark"} style={{height: `${progress * 100}%`}}/>
            </div>

            {entries.map((entry, i) => {
                const reached = progress * entries.length > i + 0.3;
                return (
                    <li key={entry.year + i} className={"relative pl-8 pb-6 last:pb-0"}>
                        {/* Punkt */}
                        <span aria-hidden className={cn(
                            "absolute left-[0.4rem] top-[0.45rem] size-2.5 -translate-x-1/2 rounded-full border transition-colors duration-500",
                            reached ? "bg-gold-dark border-gold-dark" : "bg-sand border-primary/30",
                        )}/>
                        <Reveal from={"left"} className={"sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-4 items-baseline"}>
                            <p className={"!text-lg lg:!text-xl font-bold !text-left text-gold-dark [font-family:var(--font-heading)] leading-tight"}>
                                {entry.year}
                            </p>
                            <ul className={"space-y-1"}>
                                {entry.items.map((item, j) => (
                                    <li key={j} className={"text-primary/80 !text-sm lg:!text-base"}>{item}</li>
                                ))}
                            </ul>
                        </Reveal>
                    </li>
                )
            })}
        </ol>
    )
}
