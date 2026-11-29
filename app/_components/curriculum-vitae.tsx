import Link from "next/link";
import Image from "next/image";
import {ArrowSmall, getTranslation} from "@/app/util";
import Reveal from "@/app/_components/reveal";
import Kicker from "@/app/_components/kicker";
import Stats from "@/app/_components/dr-graefe/stats";
import Timeline, {TimelineEntry} from "@/app/_components/dr-graefe/timeline";
import TrainingGrid from "@/app/_components/dr-graefe/training-grid";
// Symbole: Funktion = schiefe Nase, Ästhetik = Profil, Rekonstruktion = Nase mit Rippen- und Ohrknorpel
const FOCUS_ICONS = {1: "funktion", 2: "aesthetik", 3: "rekonstruktion"} as const;

const GRID = "grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center";

const TRAINING: { year: string, bullets: number[] }[] = [
    {year: "2011", bullets: [1]},
    {year: "2012", bullets: [2]},
    {year: "2016", bullets: [3]},
    {year: "2017", bullets: [4]},
    {year: "2018", bullets: [5]},
    {year: "2019", bullets: [6]},
    {year: "2022", bullets: [7, 8]},
    {year: "2024", bullets: [9, 10]},
    {year: "2025", bullets: [11]},
    {year: "2026", bullets: [12]},
];

const CAREER: { year: string, key: string }[] = [
    {year: "1975", key: "1975"},
    {year: "1996–2003", key: "1996"},
    {year: "2007", key: "2007"},
    {year: "2008", key: "2008"},
    {year: "2012", key: "2012"},
    {year: "2023", key: "2023"},
];

/** Porträt mit versetztem Goldrahmen dahinter. */
function Portrait() {
    return (
        <div className={"relative w-full max-w-[24rem] mx-auto"}>
            <div aria-hidden className={"absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold/50"}/>
            <div className={"relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl"}>
                <Image src={"/assets/graefe-portrait-v2.webp"} alt={"Dr. med. Hendrik Graefe"} fill priority
                       sizes={"(min-width: 1024px) 24rem, 80vw"}
                       className={"object-cover object-[50%_20%]"}/>
            </div>
        </div>
    )
}

export default function CurriculumVitae({lang}: { lang: string }) {
    const trainingEntries: TimelineEntry[] = TRAINING.map(t => ({
        year: t.year,
        items: t.bullets.map(b => getTranslation(lang, `curriculum-vitae-section-3-bullet-${b}`)),
    }));
    const careerEntries: TimelineEntry[] = CAREER.map(c => ({
        year: c.year,
        items: [getTranslation(lang, `dr-graefe-milestone-${c.key}`)],
    }));
    const courseCount = TRAINING.reduce((sum, t) => sum + t.bullets.length, 0);

    return (
        <main className={"flex flex-col overflow-x-clip"}>
            {/* ---------- Hero ---------- */}
            <section className={"relative overflow-hidden bg-primary text-light"}>
                <div aria-hidden
                     className={"absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(209,188,152,0.08),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(209,188,152,0.05),transparent_50%)]"}/>
                <div className={`${GRID} relative`}>
                    <div className={"col-span-12 grid lg:grid-cols-12 gap-10 items-center pt-12 pb-12 md:pt-16 lg:pt-20 lg:pb-16 px-2"}>
                        <div className={"lg:col-span-7 space-y-6"}>
                            <Reveal immediate><Kicker dark>{getTranslation(lang, "dr-graefe-hero-eyebrow")}</Kicker></Reveal>
                            <Reveal immediate delay={100}>
                                {/* Immer zwei Zeilen: „Dr. med.“ / „Hendrik Graefe“ – Name bricht nie um, Schrift passt sich auf dem Handy der Breite an */}
                                <h1 className={"text-[clamp(2rem,10.5vw,3rem)] md:text-6xl xl:text-7xl font-bold leading-[1.05]"}>
                                    Dr. med.<br/><span className={"whitespace-nowrap"}>Hendrik Graefe</span>
                                </h1>
                            </Reveal>
                            <Reveal immediate delay={200}>
                                <p className={"!text-left text-light-sub !text-base lg:!text-lg"}>
                                    {getTranslation(lang, "dr-graefe-hero-role")}
                                </p>
                            </Reveal>
                            <Reveal immediate delay={300}>
                                <blockquote className={"border-l-2 border-light/40 pl-4 text-xl lg:text-2xl italic max-w-xl"}>
                                    {getTranslation(lang, "dr-graefe-hero-quote")}
                                </blockquote>
                            </Reveal>
                            <Reveal immediate delay={400} className={"flex flex-wrap gap-3 pt-2"}>
                                <Link href={`/${lang}/kontakt`}
                                      className={"group btn btn-light"}>
                                    {getTranslation(lang, "dr-graefe-cta-contact")}
                                    <ArrowSmall className={"w-6 motion-safe:transition-transform group-hover:translate-x-1"}/>
                                </Link>
                                <a href={"#fortbildungen"}
                                   className={"btn btn-outline"}>
                                    {getTranslation(lang, "dr-graefe-cta-training")}
                                </a>
                            </Reveal>
                        </div>
                        <Reveal immediate delay={200} className={"lg:col-span-5 px-6 lg:px-0 pb-4"}>
                            <Portrait/>
                        </Reveal>
                    </div>
                    <div className={"col-span-12 pb-12 lg:pb-16 px-2"}>
                        <Reveal immediate delay={300}><Stats lang={lang} courses={courseCount}/></Reveal>
                    </div>
                </div>
            </section>

            {/* ---------- Über & Werdegang ---------- */}
            <section className={`${GRID} py-default lg:py-24`}>
                <div className={"col-span-12 grid lg:grid-cols-12 gap-10 lg:gap-12 px-2"}>
                    <div className={"lg:col-span-5 space-y-4 lg:sticky lg:top-28 self-start"}>
                        <Reveal><Kicker>{getTranslation(lang, "dr-graefe-career-kicker")}</Kicker></Reveal>
                        <Reveal delay={100}>
                            <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "curriculum-vitae-section-1-title")}</h2>
                        </Reveal>
                        <Reveal delay={200}><p>{getTranslation(lang, "curriculum-vitae-section-1-content")}</p></Reveal>
                    </div>
                    <div className={"lg:col-span-7 lg:pt-10"}>
                        <Timeline entries={careerEntries}/>
                    </div>
                </div>
            </section>

            {/* ---------- Schwerpunkt ---------- */}
            <section className={`${GRID} bg-light-sub/60 py-default lg:py-24`}>
                <div className={"col-span-12 space-y-10 px-2"}>
                    <div className={"space-y-4 max-w-4xl"}>
                        <Reveal><Kicker>{getTranslation(lang, "dr-graefe-focus-kicker")}</Kicker></Reveal>
                        <Reveal delay={100}>
                            <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "curriculum-vitae-section-2-title")}</h2>
                        </Reveal>
                    </div>
                    <Reveal delay={150}>
                        <p className={"lg:columns-2 lg:gap-12"}>{getTranslation(lang, "curriculum-vitae-section-2-content")}</p>
                    </Reveal>
                    <div className={"grid md:grid-cols-3 gap-4 lg:gap-6"}>
                        {([1, 2, 3] as const).map((n, i) => {
                            const icon = FOCUS_ICONS[n];
                            return (
                            <Reveal key={n} delay={i * 150} className={"h-full"}>
                                {/* Reine Info-Kachel: kein Hover-Effekt, damit sie nicht klickbar wirkt */}
                                <article className={"relative h-full overflow-hidden rounded-2xl border border-primary/10 bg-light text-primary p-6 lg:p-8"}>
                                    <div aria-hidden
                                         className={"absolute -right-10 -top-10 size-40 rounded-full bg-gold/10 blur-2xl"}/>
                                    <Image src={`/assets/focus-${icon}.webp`} alt={""} aria-hidden width={400} height={400}
                                           className={"relative size-24 lg:size-28"}/>
                                    <h3 className={"relative mt-4 text-2xl lg:text-3xl font-bold"}>{getTranslation(lang, `dr-graefe-focus-${n}-title`)}</h3>
                                    <p className={"relative mt-2 text-primary/75 !text-left"}>{getTranslation(lang, `dr-graefe-focus-${n}-text`)}</p>
                                </article>
                            </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ---------- Fortbildungen ---------- */}
            <section id={"fortbildungen"} className={"relative overflow-hidden bg-light text-primary scroll-mt-14 lg:scroll-mt-20"}>
                <div aria-hidden
                     className={"absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(209,188,152,0.07),transparent_50%),radial-gradient(ellipse_at_90%_90%,rgba(209,188,152,0.06),transparent_50%)]"}/>
                <div className={`${GRID} relative py-default lg:py-24`}>
                    <div className={"col-span-12 space-y-12 px-2"}>
                        <div className={"space-y-4 max-w-3xl md:mx-auto md:text-center"}>
                            <Reveal className={"md:flex md:justify-center"}><Kicker>{getTranslation(lang, "dr-graefe-training-kicker")}</Kicker></Reveal>
                            <Reveal delay={100}>
                                <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "curriculum-vitae-section-3-title")}</h2>
                            </Reveal>
                            <Reveal delay={200}>
                                <p className={"text-primary/75 md:!text-center"}>{getTranslation(lang, "curriculum-vitae-section-3-content")}</p>
                            </Reveal>
                        </div>
                        <TrainingGrid entries={trainingEntries}/>
                    </div>
                </div>
            </section>

            {/* ---------- CTA ---------- */}
            <section className={`${GRID} py-default lg:py-24`}>
                <Reveal className={"col-span-12 px-2"}>
                    <div className={"relative overflow-hidden rounded-3xl border border-primary/10 bg-light-sub/60 px-6 py-10 lg:px-16 lg:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"}>
                        <div className={"space-y-2 max-w-2xl"}>
                            <h2 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "dr-graefe-cta-title")}</h2>
                            <p className={"!text-left"}>{getTranslation(lang, "dr-graefe-cta-text")}</p>
                        </div>
                        <Link href={`/${lang}/kontakt`}
                              className={"group shrink-0 self-start lg:self-auto btn btn-dark !px-7 !py-3"}>
                            {getTranslation(lang, "dr-graefe-cta-contact")}
                            <ArrowSmall className={"w-6 motion-safe:transition-transform group-hover:translate-x-1"}/>
                        </Link>
                    </div>
                </Reveal>
            </section>
        </main>
    )
}
