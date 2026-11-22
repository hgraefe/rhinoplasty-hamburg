'use client'

import {ReactNode, useEffect, useRef, useState} from "react";
import Reveal from "@/app/_components/reveal";
import {cn} from "@/lib/utils";

export type TimelineEntry = { year: string, items: ReactNode[] };

/**
 * Vertikale Zeitleiste. Die Linie füllt sich beim Scrollen,
 * Einträge wechseln ab md links/rechts.
 */
export default function Timeline({entries, tone = "light"}: { entries: TimelineEntry[], tone?: "light" | "dark" }) {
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

    const dark = tone === "dark";

    return (
        <ol ref={ref} className={"relative"}>
            {/* Linie */}
            <div aria-hidden
                 className={cn("absolute top-0 bottom-0 left-[1.1rem] md:left-1/2 w-0.5 -translate-x-1/2 rounded-full",
                     dark ? "bg-light/15" : "bg-primary/10")}>
                <div className={cn("w-full rounded-full origin-top", dark ? "bg-light" : "bg-primary")}
                     style={{height: `${progress * 100}%`}}/>
            </div>

            {entries.map((entry, i) => {
                const right = i % 2 === 1;
                const reached = progress * entries.length > i + 0.3;
                return (
                    <li key={entry.year + i} className={"relative pl-12 md:pl-0 pb-10 last:pb-0 md:grid md:grid-cols-2 md:gap-16"}>
                        {/* Punkt */}
                        <span aria-hidden className={cn(
                            "absolute left-[1.1rem] md:left-1/2 top-1.5 size-4 -translate-x-1/2 rounded-full border-2 transition-colors duration-500",
                            dark
                                ? (reached ? "bg-light border-light" : "bg-primary border-light/40")
                                : (reached ? "bg-primary border-primary" : "bg-light border-primary/30"),
                        )}/>
                        <Reveal from={right ? "right" : "left"}
                                className={cn(right ? "md:col-start-2" : "md:text-right")}>
                            <p className={cn("!text-3xl lg:!text-4xl font-bold leading-none !text-left",
                                !right && "md:!text-right",
                                dark ? "text-light" : "text-primary")}>
                                {entry.year}
                            </p>
                            <ul className={"mt-2 space-y-1"}>
                                {entry.items.map((item, j) => (
                                    <li key={j} className={cn(dark ? "text-light-sub" : "text-primary/80")}>{item}</li>
                                ))}
                            </ul>
                        </Reveal>
                    </li>
                )
            })}
        </ol>
    )
}
