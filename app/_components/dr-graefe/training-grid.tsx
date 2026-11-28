import Reveal from "@/app/_components/reveal";
import type {TimelineEntry} from "@/app/_components/dr-graefe/timeline";

/** Fortbildungen als Kartenraster: eine Karte pro Jahr, neueste zuerst. */
export default function TrainingGrid({entries}: { entries: TimelineEntry[] }) {
    const sorted = [...entries].reverse();
    return (
        <div className={"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"}>
            {sorted.map((entry, i) => (
                <Reveal key={entry.year} delay={(i % 3) * 80} className={"h-full"}>
                    <article className={"group h-full rounded-2xl border border-primary/10 bg-sand/60 p-5 flex gap-4 motion-safe:transition-[transform,box-shadow,background-color] motion-safe:duration-300 hover:-translate-y-1 hover:bg-sand hover:shadow-lg"}>
                        <span className={"shrink-0 text-xl font-bold text-gold-dark [font-family:var(--font-heading)] leading-tight"}>
                            {entry.year}
                        </span>
                        <ul className={"space-y-2 border-l border-gold-dark/30 pl-4"}>
                            {entry.items.map((item, j) => (
                                <li key={j} className={"!text-sm lg:!text-base text-primary/85 leading-snug"}>{item}</li>
                            ))}
                        </ul>
                    </article>
                </Reveal>
            ))}
        </div>
    )
}
