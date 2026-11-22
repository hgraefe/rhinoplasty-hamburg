'use client'

import {CSSProperties, RefObject, useEffect, useState} from "react";
import {JELLY_EXPLODE, JellyExplodeDetail} from "@/app/_components/ocean/events";
import {playSplat} from "@/app/_components/ocean/brzz";

type Splat = {
    id: number,
    x: number, y: number,          // Position in % des Porträts
    size: number,                  // Breite in % des Porträts
    colors: [string, string],
    blob: string,                  // SVG-Pfad des Kleckses
    drops: [number, number, number][],
    drips: [number, number, number, number][], // x, Breite, Länge, Tropfdauer
    life: number,                  // Sekunden bis zum Verblassen
};

const IMG_W = 1500;
const IMG_H = 1559;
// Trefferzone im Foto: Stirn, Augenpartie, Wangen, Nase, Kinn
const TARGET = {x0: 530, x1: 1060, y0: 470, y1: 1100};

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

/** Unregelmäßiger, weich gerundeter Klecks als SVG-Pfad (viewBox 0 0 100 100) */
function blobPath() {
    const n = 9;
    const pts = Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const r = rand(24, 36);
        return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
    });
    let d = "";
    for (let i = 0; i < n; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % n];
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        d += i === 0 ? `M${(pts[n - 1][0] + x0) / 2},${(pts[n - 1][1] + y0) / 2} ` : "";
        d += `Q${x0},${y0} ${mx},${my} `;
    }
    return d + "Z";
}

function makeSplat(id: number, colors: [string, string], scale: number): Splat {
    return {
        id,
        x: rand(TARGET.x0, TARGET.x1) / IMG_W * 100,
        y: rand(TARGET.y0, TARGET.y1) / IMG_H * 100,
        size: rand(5, 11) * scale,
        colors,
        blob: blobPath(),
        drops: Array.from({length: Math.round(rand(5, 9))}, () => {
            const a = rand(0, Math.PI * 2), r = rand(40, 56);
            return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r, rand(2.5, 6)];
        }),
        drips: Array.from({length: Math.round(rand(1, 3))}, () => [rand(32, 66), rand(5, 9), rand(25, 70), rand(2.5, 5)]),
        life: rand(6, 9),
    };
}

function SplatSvg({s}: { s: Splat }) {
    const g = `goo-${s.id}`;
    return (
        <svg viewBox="0 0 100 100" className="w-full h-auto overflow-visible" style={{opacity: 0.9}}>
            <defs>
                <radialGradient id={g} cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#FFE6F8"/>
                    <stop offset="45%" stopColor={s.colors[0]}/>
                    <stop offset="100%" stopColor={s.colors[1]}/>
                </radialGradient>
            </defs>
            {s.drips.map(([x, w, len, dur], i) => (
                <g key={i} className="goo-drip" style={{"--drip": `${dur}s`} as CSSProperties}>
                    <rect x={x - w / 2} y={55} width={w} height={len} rx={w / 2} fill={`url(#${g})`}/>
                    <circle cx={x} cy={55 + len} r={w * 0.7} fill={s.colors[1]}/>
                </g>
            ))}
            <path d={s.blob} fill={`url(#${g})`}/>
            {s.drops.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#${g})`}/>)}
            {/* Glanzlicht */}
            <ellipse cx="40" cy="38" rx="10" ry="6" fill="#FFFFFF" opacity="0.55" transform="rotate(-25 40 38)"/>
            <circle cx="56" cy="34" r="2.5" fill="#FFFFFF" opacity="0.7"/>
        </svg>
    )
}

/**
 * Glibber explodierter Quallen: fliegt vom Explosionsort im Bogen auf das Gesicht,
 * bleibt kleben, läuft herunter und verblasst.
 */
export default function GooSplats({portraitRef, onHit}: {
    portraitRef: RefObject<HTMLDivElement | null>,
    onHit: () => void,
}) {
    const [splats, setSplats] = useState<Splat[]>([]);

    useEffect(() => {
        let nextId = 1;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const land = (splat: Splat, pan: number) => {
            setSplats(prev => [...prev, splat]);
            playSplat({volume: 0.35, pan});
            onHit();
            setTimeout(() => setSplats(prev => prev.filter(s => s.id !== splat.id)), (splat.life + 1.8) * 1000);
        };

        const onExplode = (e: Event) => {
            const {x, y, size, colors} = (e as CustomEvent<JellyExplodeDetail>).detail;
            const portrait = portraitRef.current;
            if (!portrait) return;
            const rect = portrait.getBoundingClientRect();
            const scale = 0.7 + (size - 48) / 62 * 0.6; // größere Qualle, größere Kleckse
            const count = Math.round(rand(3, 6));

            for (let i = 0; i < count; i++) {
                const splat = makeSplat(nextId++, colors, scale);
                const tx = rect.left + splat.x / 100 * rect.width;
                const ty = rect.top + splat.y / 100 * rect.height;
                const pan = (tx / window.innerWidth) * 2 - 1;
                const visible = rect.bottom > 0 && rect.top < window.innerHeight;
                if (reduceMotion || !visible) {
                    land(splat, pan);
                    continue;
                }

                // fliegender Glibberbatzen
                const blob = document.createElement("div");
                blob.className = "goo-flyer";
                const d = Math.max(14, splat.size / 100 * rect.width * 0.5);
                Object.assign(blob.style, {width: `${d}px`, height: `${d}px`});
                blob.style.setProperty("--c1", colors[0]);
                blob.style.setProperty("--c2", colors[1]);
                document.body.appendChild(blob);
                // Bogenflug: Scheitelpunkt oberhalb der Verbindungslinie
                const mx = (x + tx) / 2 + rand(-60, 60);
                const my = Math.min(y, ty) - rand(60, 160);
                const duration = rand(420, 700);
                const delay = i * rand(30, 90);
                const animation = blob.animate([
                    {transform: `translate(${x - d / 2}px, ${y - d / 2}px) scale(0.4) rotate(0deg)`},
                    {transform: `translate(${mx - d / 2}px, ${my - d / 2}px) scale(1.1, 0.9) rotate(200deg)`, offset: 0.5},
                    {transform: `translate(${tx - d / 2}px, ${ty - d / 2}px) scale(1.4, 0.7) rotate(380deg)`},
                ], {duration, delay, easing: "cubic-bezier(0.3, 0.1, 0.6, 1)", fill: "forwards"});
                let landed = false;
                const finish = () => {
                    if (landed) return;
                    landed = true;
                    blob.remove();
                    land(splat, pan);
                };
                animation.onfinish = finish;
                // Sicherung, falls der Browser keine Animations-Ereignisse liefert (z. B. Tab im Hintergrund)
                setTimeout(finish, duration + delay + 150);
            }
        };

        window.addEventListener(JELLY_EXPLODE, onExplode);
        return () => {
            window.removeEventListener(JELLY_EXPLODE, onExplode);
            document.querySelectorAll(".goo-flyer").forEach(el => el.remove());
        };
    }, [portraitRef, onHit]);

    return (
        <div aria-hidden className="absolute inset-0 overflow-visible pointer-events-none">
            {splats.map(s => (
                <div key={s.id} className="goo-splat"
                     style={{left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}%`, "--life": `${s.life}s`} as CSSProperties}>
                    <SplatSvg s={s}/>
                </div>
            ))}
        </div>
    )
}
