'use client'

import {CSSProperties, useEffect, useRef, useState} from "react";
import {Volume2, VolumeX} from "lucide-react";
import {audioUnlocked, playBrzz, playChomp, playExplosion, unlockAudio} from "@/app/_components/ocean/brzz";
import SharkHunter from "@/app/_components/ocean/shark";
import {JELLY_EXPLODE, JellyExplodeDetail} from "@/app/_components/ocean/events";

const LONG_PRESS_MS = 650;

type Jelly = {
    id: number,
    size: number,
    colors: [string, string],
    style: CSSProperties,
};

type Bubble = { id: number, style: CSSProperties };

const PALETTES: [string, string][] = [
    ["#FF7EDB", "#B03CD6"],
    ["#FF9AD5", "#E0438F"],
    ["#C9A2FF", "#7B3FE4"],
    ["#FFB3E6", "#D63CA8"],
];

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

function makeJellies(count: number): Jelly[] {
    return Array.from({length: count}, (_, id) => {
        const fromLeft = id % 2 === 0;
        return {
            id,
            size: rand(48, 110),
            colors: PALETTES[id % PALETTES.length],
            style: {
                "--x0": `${fromLeft ? rand(-15, 10) : rand(80, 105)}vw`,
                "--y0": `${rand(10, 85)}vh`,
                "--xm": `${rand(25, 75)}vw`,
                "--ym": `${rand(5, 80)}vh`,
                "--x1": `${fromLeft ? rand(80, 105) : rand(-15, 10)}vw`,
                "--y1": `${rand(10, 85)}vh`,
                "--r0": `${rand(-25, 25)}deg`,
                "--r1": `${rand(-25, 25)}deg`,
                "--dur": `${rand(22, 40)}s`,
                "--delay": `${rand(-40, 0)}s`,
                "--pulse": `${rand(1.4, 2.4)}s`,
                "--zap-delay": `${rand(-6, 0)}s`,
                "--zap-dur": `${rand(3, 7)}s`,
            } as CSSProperties,
        };
    });
}

function makeBubbles(count: number): Bubble[] {
    return Array.from({length: count}, (_, id) => {
        const size = rand(6, 26);
        return {
            id,
            style: {
                left: `${rand(0, 100)}vw`,
                width: size,
                height: size,
                "--dur": `${rand(9, 22)}s`,
                "--delay": `${rand(-22, 0)}s`,
                "--sway": `${rand(10, 40)}px`,
            } as CSSProperties,
        };
    });
}

function JellySvg({id, colors}: { id: number, colors: [string, string] }) {
    const gradient = `jelly-bell-${id}`;
    return (
        <svg viewBox="0 0 100 160" className="w-full h-auto overflow-visible">
            <defs>
                <radialGradient id={gradient} cx="45%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FFE6F8"/>
                    <stop offset="55%" stopColor={colors[0]}/>
                    <stop offset="100%" stopColor={colors[1]}/>
                </radialGradient>
            </defs>
            <g className="jelly-tentacles" stroke={colors[0]} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9">
                <path d="M24 60 q-8 16 0 32 q8 16 0 32"/>
                <path d="M40 64 q8 18 0 36 q-8 18 0 36"/>
                <path d="M60 64 q-8 18 0 36 q8 18 0 36"/>
                <path d="M76 60 q8 16 0 32 q-8 16 0 32"/>
            </g>
            <path className="jelly-bell"
                  d="M8 60 C8 24 28 6 50 6 C72 6 92 24 92 60 C82 67 72 57 62 64 C55 69 45 69 38 64 C28 57 18 67 8 60 Z"
                  fill={`url(#${gradient})`} stroke={colors[1]} strokeWidth="2"/>
            <g fill="#FFFFFF" opacity="0.45">
                <circle cx="34" cy="26" r="6"/>
                <circle cx="60" cy="20" r="4"/>
                <circle cx="70" cy="38" r="5"/>
                <circle cx="44" cy="44" r="3"/>
            </g>
            <g className="jelly-zap" stroke="#FFF35C" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
                <polyline points="6,72 -4,86 6,88 -6,104"/>
                <polyline points="94,72 104,86 94,88 106,104"/>
                <polyline points="50,128 42,140 56,142 46,158"/>
                <polyline points="20,10 12,0 22,-2 14,-14"/>
                <polyline points="80,10 88,0 78,-2 86,-14"/>
            </g>
        </svg>
    )
}

const SOUND_KEY = "jelly-sound";

function readSoundSetting(): boolean {
    try {
        return localStorage.getItem(SOUND_KEY) !== "off";
    } catch {
        return true;
    }
}

function toggleInSet(setter: (fn: (prev: Set<number>) => Set<number>) => void, id: number, ms: number) {
    setter(prev => new Set(prev).add(id));
    setTimeout(() => setter(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
    }), ms);
}

/**
 * Dekorative Unterwasser-Ebene: aufsteigende Blasen und fliegende Elektroquallen.
 * Die Quallen zucken in zufälligen Abständen mit hörbarem Brzz;
 * beim Anklicken gibt es einen kräftigen Stromschlag.
 */
export default function OceanLayer() {
    // Zufallswerte erst im Browser erzeugen, damit Server- und Client-HTML übereinstimmen
    const [jellies, setJellies] = useState<Jelly[]>([]);
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    const [shocked, setShocked] = useState<Set<number>>(new Set());
    const [zapping, setZapping] = useState<Set<number>>(new Set());
    const [soundOn, setSoundOn] = useState(true);
    const soundRef = useRef(true);
    const elements = useRef(new Map<number, HTMLDivElement>());

    useEffect(() => {
        const small = window.innerWidth < 768;
        setJellies(makeJellies(small ? 4 : 7));
        setBubbles(makeBubbles(small ? 10 : 18));
        const stored = readSoundSetting();
        setSoundOn(stored);
        soundRef.current = stored;

        // Ton erst nach der ersten Nutzeraktion möglich (Browser-Regel)
        const unlock = () => unlockAudio();
        window.addEventListener("pointerdown", unlock, {once: true});
        window.addEventListener("keydown", unlock, {once: true});
        return () => {
            window.removeEventListener("pointerdown", unlock);
            window.removeEventListener("keydown", unlock);
        };
    }, []);

    // Position einer Qualle -> Stereo-Panorama
    const panFor = (id: number) => {
        const rect = elements.current.get(id)?.getBoundingClientRect();
        if (!rect) return 0;
        return ((rect.left + rect.width / 2) / window.innerWidth) * 2 - 1;
    };

    // Zufällige Zuckungen jeder Qualle
    useEffect(() => {
        if (!jellies.length) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timers: ReturnType<typeof setTimeout>[] = [];
        const schedule = (j: Jelly, first: boolean) => {
            const delay = (first ? rand(2, 12) : rand(8, 18)) * 1000;
            timers.push(setTimeout(() => {
                toggleInSet(setZapping, j.id, 450);
                if (soundRef.current && audioUnlocked() && !document.hidden) {
                    playBrzz({volume: 0.12 + (j.size - 48) / 62 * 0.2, pan: panFor(j.id), duration: rand(0.3, 0.55)});
                }
                schedule(j, false);
            }, delay));
        };
        jellies.forEach(j => schedule(j, true));
        return () => timers.forEach(clearTimeout);
    }, [jellies]);

    const shock = (id: number) => {
        toggleInSet(setShocked, id, 900);
        if (soundRef.current) {
            unlockAudio();
            // nach dem Freischalten kurz warten, falls der Kontext gerade erst startet
            setTimeout(() => playBrzz({volume: 0.9, pan: panFor(id), duration: 0.85}), audioUnlocked() ? 0 : 60);
        }
    };

    // ---------- Langes Drücken: aufladen und explodieren ----------
    const [charging, setCharging] = useState<Set<number>>(new Set());
    const [exploded, setExploded] = useState<Set<number>>(new Set());
    const [bursts, setBursts] = useState<{ id: number, x: number, y: number, size: number, colors: [string, string] }[]>([]);
    const press = useRef<{ id: number, timer: ReturnType<typeof setTimeout>, done: boolean } | null>(null);

    const setIn = (setter: typeof setCharging, id: number, on: boolean) =>
        setter(prev => {
            const next = new Set(prev);
            if (on) next.add(id); else next.delete(id);
            return next;
        });

    const explode = (j: Jelly) => {
        const rect = elements.current.get(j.id)?.getBoundingClientRect();
        if (!rect) return;
        const x = rect.left + rect.width / 2, y = rect.top + rect.height * 0.35;
        setIn(setCharging, j.id, false);
        setIn(setExploded, j.id, true);
        const burstId = Date.now() + j.id;
        setBursts(prev => [...prev, {id: burstId, x, y, size: j.size, colors: j.colors}]);
        setTimeout(() => setBursts(prev => prev.filter(b => b.id !== burstId)), 900);
        // nach einer Weile taucht die Qualle wieder auf
        setTimeout(() => setIn(setExploded, j.id, false), 5000);
        if (soundRef.current) playExplosion({pan: (x / window.innerWidth) * 2 - 1});
        window.dispatchEvent(new CustomEvent<JellyExplodeDetail>(JELLY_EXPLODE, {
            detail: {x, y, size: j.size, colors: j.colors},
        }));
    };

    // ---------- Hai frisst Qualle ----------
    const explodedRef = useRef(exploded);
    explodedRef.current = exploded;
    const isAvailable = (id: number) => !explodedRef.current.has(id) && press.current?.id !== id;
    const onEat = (id: number, x: number, y: number) => {
        const j = jellies.find(jj => jj.id === id);
        setIn(setCharging, id, false);
        setIn(setExploded, id, true);
        setTimeout(() => setIn(setExploded, id, false), 6000);
        if (j) {
            const burstId = Date.now() + id;
            setBursts(prev => [...prev, {id: burstId, x, y, size: j.size * 0.6, colors: j.colors}]);
            setTimeout(() => setBursts(prev => prev.filter(b => b.id !== burstId)), 900);
        }
        if (soundRef.current) {
            const pan = (x / window.innerWidth) * 2 - 1;
            playChomp({pan});
            setTimeout(() => playBrzz({volume: 0.7, pan, duration: 0.5}), 90);
        }
    };

    const onPressStart = (j: Jelly, e: React.PointerEvent<HTMLDivElement>) => {
        if (exploded.has(j.id)) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        unlockAudio();
        setIn(setCharging, j.id, true);
        if (soundRef.current) setTimeout(() => playBrzz({volume: 0.6, pan: panFor(j.id), duration: LONG_PRESS_MS / 1000}), 30);
        const state = {
            id: j.id, done: false,
            timer: setTimeout(() => {
                state.done = true;
                explode(j);
            }, LONG_PRESS_MS),
        };
        press.current = state;
    };

    const onPressEnd = (j: Jelly) => {
        const state = press.current;
        if (!state || state.id !== j.id) return;
        press.current = null;
        clearTimeout(state.timer);
        setIn(setCharging, j.id, false);
        if (!state.done) shock(j.id); // kurz gedrückt = normaler Stromschlag
    };

    const onPressCancel = (j: Jelly) => {
        const state = press.current;
        if (!state || state.id !== j.id) return;
        press.current = null;
        clearTimeout(state.timer);
        setIn(setCharging, j.id, false);
    };

    const toggleSound = () => {
        const next = !soundOn;
        setSoundOn(next);
        soundRef.current = next;
        try {
            localStorage.setItem(SOUND_KEY, next ? "on" : "off");
        } catch {
            // ignorieren
        }
        if (next) {
            unlockAudio();
            setTimeout(() => playBrzz({volume: 0.5, duration: 0.35}), 60);
        }
    };

    return (
        <>
            <div aria-hidden className="ocean-layer pointer-events-none fixed inset-0 z-40 overflow-hidden">
                {bubbles.map(b => (
                    <span key={b.id} className="ocean-bubble" style={b.style}/>
                ))}
                {jellies.map(j => (
                    <div key={j.id} className="jelly-flight" style={j.style}>
                        <div ref={el => {
                            if (el) elements.current.set(j.id, el);
                            else elements.current.delete(j.id);
                        }}
                             className={[
                                 "jelly-bob",
                                 zapping.has(j.id) && "jelly-zapping",
                                 shocked.has(j.id) && "jelly-shocked",
                                 charging.has(j.id) && "jelly-charging",
                                 exploded.has(j.id) && "jelly-gone",
                             ].filter(Boolean).join(" ")}
                             style={{width: j.size, "--charge": `${LONG_PRESS_MS}ms`} as CSSProperties}
                             onPointerDown={e => onPressStart(j, e)}
                             onPointerUp={() => onPressEnd(j)}
                             onPointerCancel={() => onPressCancel(j)}
                             onContextMenu={e => e.preventDefault()}>
                            <JellySvg id={j.id} colors={j.colors}/>
                        </div>
                    </div>
                ))}
                <SharkHunter jellyElements={elements} isAvailable={isAvailable} onEat={onEat}/>
                {bursts.map(b => (
                    <div key={b.id} className="jelly-burst"
                         style={{left: b.x, top: b.y, width: b.size * 3, height: b.size * 3, "--c1": b.colors[0], "--c2": b.colors[1]} as CSSProperties}>
                        {Array.from({length: 10}, (_, i) => (
                            <span key={i} className="jelly-burst-drop"
                                  style={{"--a": `${i * 36 + rand(-12, 12)}deg`, "--d": `${b.size * rand(0.9, 1.6)}px`} as CSSProperties}/>
                        ))}
                    </div>
                ))}
            </div>
            <button type="button" onClick={toggleSound}
                    aria-label={soundOn ? "Quallen-Geräusche ausschalten" : "Quallen-Geräusche einschalten"}
                    aria-pressed={soundOn}
                    className="fixed bottom-4 right-4 z-50 grid size-11 place-items-center rounded-full bg-primary text-light shadow-lg ring-2 ring-light/40 hover:scale-110 transition-transform">
                {soundOn ? <Volume2 aria-hidden className="size-5"/> : <VolumeX aria-hidden className="size-5"/>}
            </button>
        </>
    )
}
