// Elektrisches "Brzz" – komplett mit der Web Audio API erzeugt, keine Audiodatei nötig.
// Bestandteile: Zündfunke ("Tssk"), hart verzerrtes Netzbrummen, zischender Lichtbogen, knackende Funken.

let ctx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let distortionCurve: Float32Array | null = null;

function context(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!ctx) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        ctx = new Ctor();
    }
    return ctx;
}

/** Browser erlauben Ton erst nach einer Nutzeraktion – hier wird der Audio-Kontext freigeschaltet. */
export function unlockAudio() {
    const c = context();
    if (c && c.state === "suspended") void c.resume();
}

export function audioUnlocked() {
    return !!ctx && ctx.state === "running";
}

function noise(c: AudioContext) {
    if (!noiseBuffer) {
        noiseBuffer = c.createBuffer(1, c.sampleRate, c.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
}

/** Harte Übersteuerung – macht aus dem Brummen ein kratziges Hochspannungs-Schnarren */
function distortion() {
    if (!distortionCurve) {
        const n = 1024;
        distortionCurve = new Float32Array(n);
        const k = 60;
        for (let i = 0; i < n; i++) {
            const x = (i * 2) / n - 1;
            distortionCurve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
        }
    }
    return distortionCurve;
}

/**
 * Spielt ein Brzz.
 * @param volume 0…1
 * @param pan -1 (links) … 1 (rechts)
 * @param duration Sekunden
 */
export function playBrzz({volume = 0.5, pan = 0, duration = 0.45}: { volume?: number, pan?: number, duration?: number } = {}) {
    const c = context();
    if (!c || c.state !== "running") return;
    const now = c.currentTime;
    const end = now + duration;
    const level = Math.max(0, Math.min(1, volume));
    const sources: AudioScheduledSourceNode[] = [];

    // Ausgang: Kompressor hält die Spitzen im Zaum, Panner setzt die Qualle in den Raum
    const out = c.createGain();
    out.gain.value = level * 0.55;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 6;
    const panner = c.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    out.connect(comp).connect(panner).connect(c.destination);

    const noiseSource = () => {
        const s = c.createBufferSource();
        s.buffer = noise(c);
        s.loop = true;
        s.loopStart = Math.random() * 0.5;
        sources.push(s);
        return s;
    };

    // 1. Zündfunke: schneller Abwärts-Sweep + Rauschstoß
    const zap = c.createOscillator();
    zap.type = "sawtooth";
    zap.frequency.setValueAtTime(3200 + Math.random() * 1500, now);
    zap.frequency.exponentialRampToValueAtTime(180, now + 0.07);
    const zapGain = c.createGain();
    zapGain.gain.setValueAtTime(0.0001, now);
    zapGain.gain.exponentialRampToValueAtTime(0.7, now + 0.004);
    zapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    zap.connect(zapGain).connect(out);
    sources.push(zap);

    // 2. Netzbrummen: Rechteck + Sägezahn, hart verzerrt, schnell zerhackt
    const hum = 100 + Math.random() * 40;
    const oscA = c.createOscillator();
    oscA.type = "square";
    oscA.frequency.setValueAtTime(hum, now);
    const oscB = c.createOscillator();
    oscB.type = "sawtooth";
    oscB.frequency.setValueAtTime(hum * 2.97, now);
    oscB.frequency.linearRampToValueAtTime(hum * 2.4, end);
    const pre = c.createGain();
    pre.gain.value = 0.8;
    const shaper = c.createWaveShaper();
    shaper.curve = distortion() as Float32Array<ArrayBuffer>;
    shaper.oversample = "4x";
    const humBand = c.createBiquadFilter();
    humBand.type = "bandpass";
    humBand.frequency.value = 900;
    humBand.Q.value = 0.6;
    const chop = c.createGain();
    chop.gain.value = 0.5;
    const lfo = c.createOscillator();
    lfo.type = "square";
    lfo.frequency.setValueAtTime(70 + Math.random() * 50, now);
    const lfoDepth = c.createGain();
    lfoDepth.gain.value = 0.5;
    lfo.connect(lfoDepth).connect(chop.gain);
    oscA.connect(pre);
    oscB.connect(pre);
    pre.connect(shaper).connect(humBand).connect(chop);
    const humGain = c.createGain();
    humGain.gain.value = 0;
    chop.connect(humGain).connect(out);
    sources.push(oscA, oscB, lfo);

    // 3. Lichtbogen: hohes, zischendes Rauschen
    const sizzle = noiseSource();
    const sizzleHp = c.createBiquadFilter();
    sizzleHp.type = "highpass";
    sizzleHp.frequency.value = 4500;
    const sizzleGain = c.createGain();
    sizzleGain.gain.value = 0;
    sizzle.connect(sizzleHp).connect(sizzleGain).connect(out);

    // Stotternde Hüllkurve: der Strom reißt ab und zündet neu
    let t = now + 0.01;
    let on = true;
    humGain.gain.setValueAtTime(0, now);
    sizzleGain.gain.setValueAtTime(0, now);
    while (t < end) {
        const a = on ? 0.55 + Math.random() * 0.45 : 0.04;
        humGain.gain.setTargetAtTime(a, t, 0.002);
        sizzleGain.gain.setTargetAtTime(on ? 0.25 + Math.random() * 0.35 : 0.02, t, 0.002);
        t += on ? 0.025 + Math.random() * 0.06 : 0.008 + Math.random() * 0.02;
        on = !on;
    }
    humGain.gain.setTargetAtTime(0, end, 0.01);
    sizzleGain.gain.setTargetAtTime(0, end, 0.008);

    // 4. Funken: kurze, harte Knackser über die ganze Dauer
    const sparks = noiseSource();
    const sparkHp = c.createBiquadFilter();
    sparkHp.type = "highpass";
    sparkHp.frequency.value = 2500;
    const sparkGain = c.createGain();
    sparkGain.gain.setValueAtTime(0, now);
    sparks.connect(sparkHp).connect(sparkGain).connect(out);
    const sparkCount = Math.round(6 + duration * 18);
    for (let i = 0; i < sparkCount; i++) {
        const at = now + Math.random() * duration;
        const len = 0.003 + Math.random() * 0.01;
        sparkGain.gain.setValueAtTime(0.8 + Math.random() * 0.6, at);
        sparkGain.gain.setValueAtTime(0, at + len);
    }

    for (const s of sources) {
        s.start(now);
        s.stop(end + 0.08);
    }
    oscA.onended = () => out.disconnect();
}

/** Explosion einer Qualle: dumpfer Plopp, nasser Rauschstoß und ein letzter Funkenregen. */
export function playExplosion({volume = 0.9, pan = 0}: { volume?: number, pan?: number } = {}) {
    const c = context();
    if (!c || c.state !== "running") return;
    const now = c.currentTime;
    const out = c.createGain();
    out.gain.value = Math.max(0, Math.min(1, volume)) * 0.8;
    const panner = c.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    out.connect(panner).connect(c.destination);

    // dumpfer Plopp
    const boom = c.createOscillator();
    boom.type = "sine";
    boom.frequency.setValueAtTime(220, now);
    boom.frequency.exponentialRampToValueAtTime(40, now + 0.3);
    const boomGain = c.createGain();
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.exponentialRampToValueAtTime(1, now + 0.01);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    boom.connect(boomGain).connect(out);

    // nasser Glibber-Rauschstoß
    const splash = c.createBufferSource();
    splash.buffer = noise(c);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(5000, now);
    lp.frequency.exponentialRampToValueAtTime(300, now + 0.4);
    const splashGain = c.createGain();
    splashGain.gain.setValueAtTime(0.0001, now);
    splashGain.gain.exponentialRampToValueAtTime(0.7, now + 0.015);
    splashGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    splash.connect(lp).connect(splashGain).connect(out);

    boom.start(now);
    boom.stop(now + 0.4);
    splash.start(now);
    splash.stop(now + 0.5);
    boom.onended = () => out.disconnect();

    // letzter Stromstoß
    playBrzz({volume: volume * 0.7, pan, duration: 0.3});
}

/** Leises, nasses "Splatsch" beim Auftreffen eines Glibberbatzens. */
export function playSplat({volume = 0.4, pan = 0}: { volume?: number, pan?: number } = {}) {
    const c = context();
    if (!c || c.state !== "running") return;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = noise(c);
    src.loopStart = Math.random() * 0.5;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900 + Math.random() * 600, now);
    bp.frequency.exponentialRampToValueAtTime(250, now + 0.12);
    bp.Q.value = 1.2;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.001, Math.min(1, volume)), now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    const panner = c.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    src.connect(bp).connect(g).connect(panner).connect(c.destination);
    src.start(now);
    src.stop(now + 0.2);
    src.onended = () => panner.disconnect();
}

/** Haibiss: zwei dumpfe Schnapper mit einem kurzen Knacken. */
export function playChomp({volume = 0.8, pan = 0}: { volume?: number, pan?: number } = {}) {
    const c = context();
    if (!c || c.state !== "running") return;
    const now = c.currentTime;
    const out = c.createGain();
    out.gain.value = Math.max(0, Math.min(1, volume)) * 0.8;
    const panner = c.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    out.connect(panner).connect(c.destination);

    for (const [at, pitch] of [[0, 150], [0.11, 120]] as const) {
        const t = now + at;
        const thump = c.createOscillator();
        thump.type = "sine";
        thump.frequency.setValueAtTime(pitch, t);
        thump.frequency.exponentialRampToValueAtTime(45, t + 0.12);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(1, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        thump.connect(g).connect(out);
        thump.start(t);
        thump.stop(t + 0.16);

        const crack = c.createBufferSource();
        crack.buffer = noise(c);
        crack.loopStart = Math.random() * 0.5;
        const bp = c.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1800;
        bp.Q.value = 2;
        const cg = c.createGain();
        cg.gain.setValueAtTime(0.0001, t);
        cg.gain.exponentialRampToValueAtTime(0.6, t + 0.002);
        cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
        crack.connect(bp).connect(cg).connect(out);
        crack.start(t);
        crack.stop(t + 0.05);
    }
    setTimeout(() => out.disconnect(), 600);
}
