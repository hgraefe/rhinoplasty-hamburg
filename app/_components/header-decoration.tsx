'use client'

import {CSSProperties, useEffect, useState} from "react";

/**
 * Saisonale Deko im Header zwischen Logo und Menü (Datum des Besuchers, jedes Jahr automatisch):
 * - Weihnachten: 1. Advent bis einschließlich 26.12. – goldener Rentierschlitten fliegt durch
 * - Silvester/Neujahr: 31.12. und 1.1. – kleine goldene Raketen zerplatzen oben
 * Sonst bleibt der Platz leer. Wer „Bewegung reduzieren“ eingestellt hat, sieht keine Deko (globals.css).
 * Vorschau unabhängig vom Datum: ?deko=weihnachten oder ?deko=silvester an die Adresse hängen.
 */

type Season = "christmas" | "newyear" | null;

/** 1. Advent = vierter Sonntag vor Weihnachten (liegt zwischen 27. November und 3. Dezember). */
function firstAdvent(year: number) {
    const christmasEve = new Date(year, 11, 24);
    const fourthAdvent = new Date(year, 11, 24 - christmasEve.getDay()); // Sonntag vor/an Heiligabend
    return new Date(year, 11, fourthAdvent.getDate() - 21);
}

export function seasonFor(now = new Date()): Season {
    const year = now.getFullYear();
    if (now >= firstAdvent(year) && now < new Date(year, 11, 27)) return "christmas"; // bis 26.12. einschl.
    if (now >= new Date(year, 11, 31) || now < new Date(year, 0, 2)) return "newyear"; // 31.12. und 1.1.
    return null;
}

export default function HeaderDecoration() {
    // Erst im Browser entscheiden (statische Seite wird vorab gebaut, das Datum zählt beim Besuch)
    const [season, setSeason] = useState<Season>(null);
    useEffect(() => {
        const preview = new URLSearchParams(window.location.search).get("deko");
        setSeason(preview === "weihnachten" ? "christmas" : preview === "silvester" ? "newyear" : seasonFor());
    }, []);

    return (
        <div aria-hidden className={"deco-zone relative flex-1 self-stretch overflow-hidden mx-3 lg:mx-8"}>
            {season === "christmas" && <Sleigh/>}
            {season === "newyear" && <Fireworks/>}
        </div>
    );
}

/** Raketen steigen in Gruppen von zwei bis drei auf und zerplatzen in goldene Strahlen. */
function Fireworks() {
    // Position, Höhe des Zerplatzens (von oben), Startverzögerung, Farbe und Größe je Rakete.
    // Gruppen mit fast gleicher Verzögerung zerplatzen zusammen – so wirkt es wie ein echtes Feuerwerk.
    const rockets = [
        {left: "16%", burst: "30%", delay: "0s", hue: "#C9A86A", size: 1},
        {left: "44%", burst: "20%", delay: "0.35s", hue: "#9A7148", size: 1.25},
        {left: "70%", burst: "34%", delay: "0.8s", hue: "#D9C29A", size: 0.85},
        {left: "30%", burst: "24%", delay: "3s", hue: "#9A7148", size: 1.15},
        {left: "60%", burst: "32%", delay: "3.3s", hue: "#C9A86A", size: 0.9},
        {left: "86%", burst: "22%", delay: "3.7s", hue: "#9A7148", size: 1.1},
    ];
    return (
        <div className={"nye-show absolute inset-0"}>
            {rockets.map((r, i) => (
                <div key={i} className={"nye-rocket-lane absolute inset-y-0"}
                     style={{left: r.left, "--burst": r.burst, "--delay": r.delay, "--hue": r.hue, "--size": r.size} as CSSProperties}>
                    <span className={"nye-trail"}/>
                    <span className={"nye-burst"}>
                        <span className={"nye-flash"}/>
                        {/* Außen: Schwerkraft zieht nach unten, innen: Strahl fliegt nach außen → Bogen nach unten */}
                        {/* 24 feine Strahlen mit leuchtender Spitze, unterschiedlich lang – wirkt dicht wie echtes Feuerwerk */}
                        {Array.from({length: 24}, (_, k) => {
                            const a = k * 15 + (i % 2) * 7.5;
                            // Strahlen knicken zur Erde hin ab: waagerechte am stärksten, senkrechte kaum
                            // (rechts im, links gegen den Uhrzeigersinn) – so bündeln sie sich unten nicht
                            const tilt = Math.round(40 * Math.sin(a * Math.PI / 180));
                            const len = (0.72 + ((k * 7 + i * 3) % 5) * 0.08).toFixed(2); // 0,72–1,04, fest verteilt
                            return (
                                <span key={k} className={"nye-fall"}>
                                    <span className={"nye-ray"} style={{"--a": `${a}deg`, "--tilt": `${tilt}deg`, "--len": len} as CSSProperties}/>
                                </span>
                            );
                        })}
                    </span>
                </div>
            ))}
        </div>
    );
}

/** Goldener Rentierschlitten, fliegt alle 16 s einmal von links nach rechts. */
function Sleigh() {
    return (
                <div className={"santa-fly absolute top-1/2 -translate-y-1/2 w-[92px] lg:w-[120px]"}>
                    <svg className={"santa-bob block w-full h-auto"} viewBox="0 -4 132 40" fill="#9A7148" stroke="#9A7148"
                         strokeLinecap="round" strokeLinejoin="round" opacity={0.9}>
                        <defs>
                            {/* Rentier im Flug, Blick nach rechts */}
                            <g id="santa-deer">
                                <path d="M8.5 15.8 C9.5 12.6 13.5 12 17.5 12.4 C21 12.7 23 12.2 25 13.2 C27 14.3 27.2 17.6 25.2 18.9 C22.4 20.5 16.5 20.2 12.6 19.7 C10 19.3 8 18 8.5 15.8 Z"/>
                                <path d="M22.6 13.6 C23.8 10.4 25.4 7.6 27.2 5.9 C28.6 4.6 30.6 4.5 31.6 5.6 L34.6 7.2 C35.2 7.7 34.8 8.5 34 8.6 L31.2 9 C29.8 10.4 28.8 12.6 27.6 15.4 Z"/>
                                <path d="M28.6 5 L27 3.6 L28.8 3.9 Z"/>
                                <g fill="none" strokeWidth={0.75}>
                                    <path d="M29.6 4.6 C29 2 27.4 0.2 24.8 -0.6 M28.6 2.1 L29.6 0.2 M26.8 0.2 L27.2 -1.6"/>
                                    <path d="M30.6 4.6 C31.4 2.2 33.2 0.6 35 0.2 M32.4 2 L33.6 2.4 M33.6 0.8 L34.6 -0.8"/>
                                </g>
                                <g fill="none" strokeWidth={1.05}>
                                    <path d="M24.6 18.6 L28.2 19.8 L27.6 22.6"/>
                                    <path d="M23 19.2 L26.6 22.4 L29.4 22"/>
                                    <path d="M11 19.2 L5.2 20.6 L2.6 19.8"/>
                                    <path d="M12.6 19.7 L7.6 22.8 L5 23"/>
                                </g>
                                <path d="M8.8 15 C7.6 13.8 7.4 12.8 8 12.4 C8.8 13 9.4 13.8 9.8 14.6 Z"/>
                            </g>
                        </defs>
                        {/* Zügel */}
                        <path d="M25 14 C40 19 58 18 81 15.6 M80 17 C92 17 104 15.5 120 13.6" fill="none" strokeWidth={0.45} opacity={0.85}/>
                        {/* Schlitten mit Kufe */}
                        <path d="M3 30 H33 C39 30 41.5 27 39.2 24.4" fill="none" strokeWidth={1}/>
                        <path d="M11 26 V30 M28 26 V30" fill="none" strokeWidth={0.9}/>
                        <path stroke="none" d="M6.2 6.4 C3 6.4 3 11 6.4 11 C7.4 17 8 21.8 9.8 23.8 C11.2 25.4 13.2 26 16 26 H30.4 C35.2 26 38 23 38.6 18.6 C35.6 19.6 31.6 19.2 29 17.2 H22 C18 13.2 12.8 10 9.6 7.4 C8.6 6.7 7.4 6.4 6.2 6.4 Z"/>
                        {/* Geschenkesack */}
                        <path stroke="none" opacity={0.7} d="M7.6 11 C6.8 7.6 9.4 5.6 11.6 6.6 C13.2 5.6 14.4 7.2 13.8 9.2 C14.8 11 13.4 13 10.6 13 Z"/>
                        {/* Weihnachtsmann mit Mütze */}
                        <path stroke="none" d="M14.4 17.2 C14 12 16.4 10.2 19.2 10.2 C22.4 10.2 24.2 12.4 23.8 17.2 Z"/>
                        <circle stroke="none" cx="19.4" cy="7.6" r="2.5"/>
                        <path stroke="none" d="M16.8 7.2 C17.2 3.2 21.2 2 24.4 4.4 L21.8 6.6 Z"/>
                        <circle stroke="none" cx="24.8" cy="4.6" r="1.05"/>
                        <path d="M22.6 12.6 L25 14" fill="none" strokeWidth={0.9}/>
                        {/* Rentiere, leicht versetzt galoppierend */}
                        <g className={"santa-gallop"}><use href="#santa-deer" x="52" y="2"/></g>
                        <g className={"santa-gallop santa-gallop-late"}><use href="#santa-deer" x="92" y="0"/></g>
                    </svg>
                    {/* Goldstaub hinter dem Schlitten */}
                    {[0, 1, 2, 3, 4, 5].map(i => (
                        <span key={i} className={"santa-dust"} style={{animationDelay: `${i * 0.2}s`, top: `${70 + (i % 3) * 6}%`}}/>
                    ))}
                </div>
    );
}
