'use client'

import {MutableRefObject, useEffect, useRef, useState} from "react";

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

/** Cartoon-Hai, blickt nach rechts. Der Unterkiefer klappt per CSS-Klasse auf. */
function SharkSvg() {
    return (
        <svg viewBox="0 0 200 100" className="w-full h-auto overflow-visible">
            {/* Schwanzflosse */}
            <path className="shark-tail" d="M36 50 L4 16 C12 32 15 43 13 50 C15 57 12 68 4 84 Z" fill="#4A6C93"/>
            {/* Rückenflosse */}
            <path d="M92 28 L110 0 C112 10 118 20 128 26 Z" fill="#4A6C93"/>
            {/* Maulinneres, nur bei offenem Maul sichtbar */}
            <path className="shark-mouth" d="M146 58 L192 52 L190 70 L146 66 Z" fill="#7A1F2B"/>
            {/* Körper */}
            <path d="M30 50 C52 24 112 16 152 28 C172 34 186 43 194 52 C186 55 172 57 150 58 C112 70 56 72 30 50 Z" fill="#5B7FA8"/>
            {/* heller Bauch */}
            <path d="M62 58 C92 66 128 64 150 58 C138 66 108 74 80 70 Z" fill="#E6F0F8"/>
            {/* Oberkiefer-Zähne */}
            <g fill="#FFFFFF">
                {[154, 162, 170, 178, 186].map(x => <path key={x} d={`M${x} 56 L${x + 3} 62 L${x + 6} 55 Z`}/>)}
            </g>
            {/* Unterkiefer mit Zähnen */}
            <g className="shark-jaw">
                <path d="M146 60 C162 60 178 58 192 55 C190 62 176 70 156 70 C150 70 146 66 146 60 Z" fill="#E6F0F8"/>
                <g fill="#FFFFFF">
                    {[156, 164, 172, 180].map(x => <path key={x} d={`M${x} 61 L${x + 3} 55 L${x + 6} 60 Z`}/>)}
                </g>
            </g>
            {/* Brustflosse */}
            <path d="M106 60 L94 88 C106 80 118 72 128 64 Z" fill="#4A6C93"/>
            {/* Kiemen */}
            <g stroke="#3F5E82" strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M128 38 C125 44 125 50 128 56"/>
                <path d="M134 38 C131 44 131 50 134 56"/>
                <path d="M140 39 C137 45 137 50 140 55"/>
            </g>
            {/* Auge */}
            <circle cx="160" cy="40" r="4.5" fill="#111827"/>
            <circle cx="161.5" cy="38.5" r="1.4" fill="#FFFFFF"/>
            {/* Blitze beim Stromschlag */}
            <g className="shark-zap" stroke="#FFF35C" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
                <polyline points="60,24 52,10 62,8 54,-6"/>
                <polyline points="120,18 128,4 118,2 126,-12"/>
                <polyline points="90,76 82,90 92,92 84,106"/>
                <polyline points="170,74 178,88 168,90 176,104"/>
            </g>
        </svg>
    )
}

type Hunt = {
    target: number | null,
    x: number, y: number,
    angle: number,           // Schwimmrichtung in Radiant
    state: "hunt" | "leave",
    started: number,
};

/**
 * Hai, der in Abständen auftaucht, eine Qualle jagt und frisst – und dabei einen Stromschlag bekommt.
 */
export default function SharkHunter({jellyElements, isAvailable, onEat}: {
    jellyElements: MutableRefObject<Map<number, HTMLDivElement>>,
    isAvailable: (id: number) => boolean,
    onEat: (id: number, x: number, y: number) => void,
}) {
    const sharkRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(false);
    // aktuelle Callbacks, ohne die Schleife neu zu starten
    const available = useRef(isAvailable);
    const eat = useRef(onEat);
    available.current = isAvailable;
    eat.current = onEat;

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame = 0;
        let spawnTimer: ReturnType<typeof setTimeout>;
        let hunt: Hunt | null = null;
        let last = 0;

        const size = () => window.innerWidth < 768 ? 110 : 170;

        const center = (id: number) => {
            const r = jellyElements.current.get(id)?.getBoundingClientRect();
            return r ? {x: r.left + r.width / 2, y: r.top + r.height * 0.3, w: r.width} : null;
        };

        const pickTarget = () => {
            const ids = [...jellyElements.current.keys()].filter(id => available.current(id));
            return ids.length ? ids[Math.floor(Math.random() * ids.length)] : null;
        };

        const schedule = (first = false) => {
            spawnTimer = setTimeout(spawn, (first ? rand(5, 9) : rand(12, 25)) * 1000);
        };

        const spawn = () => {
            const target = pickTarget();
            const t = target !== null ? center(target) : null;
            const fromLeft = t ? t.x > window.innerWidth / 2 : Math.random() < 0.5;
            const s = size();
            hunt = {
                target,
                x: fromLeft ? -s : window.innerWidth + s,
                y: rand(0.15, 0.85) * window.innerHeight,
                angle: fromLeft ? 0 : Math.PI,
                state: target === null ? "leave" : "hunt",
                started: performance.now(),
            };
            last = 0;
            setActive(true);
            frame = requestAnimationFrame(step);
        };

        const finish = () => {
            hunt = null;
            setActive(false);
            schedule();
        };

        const step = (time: number) => {
            const el = sharkRef.current;
            if (!hunt || !el) return;
            const dt = last ? Math.min(0.05, (time - last) / 1000) : 0.016;
            last = time;
            const s = size();
            const speed = s * (hunt.state === "hunt" ? 2.1 : 2.8); // px pro Sekunde

            if (hunt.state === "hunt") {
                const t = hunt.target !== null && available.current(hunt.target) ? center(hunt.target) : null;
                if (!t || time - hunt.started > 14000) {
                    // Beute weg (explodiert/gefressen) oder zu lange gejagt: neue Beute oder abdrehen
                    const next = pickTarget();
                    if (next !== null && time - hunt.started < 14000) hunt.target = next;
                    else hunt.state = "leave";
                } else {
                    // Maulposition (vorne am Kopf)
                    const mouthX = hunt.x + Math.cos(hunt.angle) * s * 0.45;
                    const mouthY = hunt.y + Math.sin(hunt.angle) * s * 0.45;
                    const dx = t.x - mouthX, dy = t.y - mouthY;
                    const dist = Math.hypot(dx, dy);
                    // sanft zur Beute drehen
                    const want = Math.atan2(dy, dx);
                    let diff = want - hunt.angle;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    hunt.angle += Math.max(-3 * dt, Math.min(3 * dt, diff));
                    el.classList.toggle("shark-open", dist < s * 1.1);
                    if (dist < Math.max(18, t.w * 0.45)) {
                        // Happs!
                        el.classList.remove("shark-open");
                        el.classList.add("shark-shocked");
                        setTimeout(() => el.classList.remove("shark-shocked"), 700);
                        eat.current(hunt.target!, t.x, t.y);
                        hunt.state = "leave";
                    }
                }
            } else {
                // geradeaus weiter, Richtung langsam wieder waagerecht
                const flat = Math.cos(hunt.angle) >= 0 ? 0 : Math.PI;
                let diff = flat - hunt.angle;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                hunt.angle += diff * Math.min(1, dt * 1.5);
                el.classList.remove("shark-open");
            }

            hunt.x += Math.cos(hunt.angle) * speed * dt;
            hunt.y += Math.sin(hunt.angle) * speed * dt;

            // Darstellung: nach links schwimmend gespiegelt, Neigung begrenzt
            const left = Math.cos(hunt.angle) < 0;
            const tilt = left ? Math.atan2(Math.sin(hunt.angle), -Math.cos(hunt.angle)) : hunt.angle;
            const clampedTilt = Math.max(-0.6, Math.min(0.6, left ? -tilt : tilt));
            el.style.width = `${s}px`;
            el.style.transform = `translate(${hunt.x - s / 2}px, ${hunt.y - s / 4}px) rotate(${clampedTilt}rad) scaleX(${left ? -1 : 1})`;

            const out = hunt.x < -s * 1.5 || hunt.x > window.innerWidth + s * 1.5 || hunt.y < -s * 1.5 || hunt.y > window.innerHeight + s * 1.5;
            if (hunt.state === "leave" && out) {
                finish();
                return;
            }
            frame = requestAnimationFrame(step);
        };

        schedule(true);
        return () => {
            clearTimeout(spawnTimer);
            cancelAnimationFrame(frame);
        };
    }, [jellyElements]);

    return (
        <div ref={sharkRef} aria-hidden className="shark" style={{display: active ? "block" : "none"}}>
            <div className="shark-swim">
                <SharkSvg/>
            </div>
        </div>
    )
}
