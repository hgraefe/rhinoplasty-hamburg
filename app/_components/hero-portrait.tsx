'use client'

import {useCallback, useEffect, useRef, useState} from "react";
import {cn} from "@/lib/utils";
import GooSplats from "@/app/_components/goo-splats";

const SRC = "/assets/new-hero-12-08.webp";
// R = Lidöffnungen, G = weichgezeichnet (Lidschatten) – erzeugt aus dem Foto
const MASK = "/assets/hero-eyes-mask.png?v=3";
const IMG_W = 1500;
const IMG_H = 1559;

type Eye = {
    iris: [number, number],     // Iris-Mittelpunkt im Foto
    radius: number,             // Iris-Radius
    minX: number, maxX: number, // wie weit die Iris in der Lidöffnung waagerecht wandern darf
    yAtMin: number, yAtMax: number, // Mittellinie der (schrägen) Lidöffnung an minX / maxX
    sclera: [number, number, number],
};

// Werte im Originalbild (Pixel), vermessen am Foto
const EYES: [Eye, Eye] = [
    {iris: [700, 629], radius: 20, minX: 642, maxX: 703, yAtMin: 622, yAtMax: 628, sclera: [0.86, 0.82, 0.82]},
    {iris: [990, 703], radius: 18, minX: 927, maxX: 994, yAtMin: 696, yAtMax: 702, sclera: [0.90, 0.86, 0.85]},
];
// Blick nach oben/unten: die Lider überdecken die Iris dann teilweise – wie bei echten Augen
const EYE_UP = 13;
const EYE_DOWN = 11;
const SPLIT_X = 845;             // Grenze zwischen linkem und rechtem Auge
const NOSE_CENTER = [790, 770];
const NOSE_RADIUS = [110, 155];
const NOSE_MIN = 0.86;           // klein
const NOSE_MAX = 1.12;           // groß
const NOSE_PERIOD = 4.5;         // Sekunden pro Zyklus
const PUPIL_RADIUS = 5.5;        // Pupille im Foto
const PUPIL_SCALE = 1.9;         // so viel größer wird sie dargestellt
// Mund bewegt sich von selbst: so lange bleibt er offen (Lächeln) bzw. geschlossen, in Sekunden
const MOUTH_OPEN_SECONDS = [2.5, 6];
const MOUTH_CLOSED_SECONDS = [1.2, 3.5];
const MOUTH_DISPLACEMENT_SCALE = 2.1; // muss zur Erzeugung der Maske passen

const VERTEX = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
    v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
uniform sampler2D u_img;
uniform sampler2D u_mask;
uniform vec2 u_size;
uniform float u_split;
uniform vec2 u_irisL0;
uniform vec2 u_irisR0;
uniform vec2 u_irisL;
uniform vec2 u_irisR;
uniform float u_radiusL;
uniform float u_radiusR;
uniform vec3 u_scleraL;
uniform vec3 u_scleraR;
uniform vec2 u_noseC;
uniform vec2 u_noseR;
uniform float u_nose;
uniform float u_pupil0;
uniform float u_pupil1;
uniform float u_mouth;
uniform float u_mouthScale;
varying vec2 v_uv;

// senkrechte Verschiebung für "Mund zu" (Blau-Kanal der Maske, 0.5 = keine Verschiebung)
float mouthShift(vec2 uv) {
    return (texture2D(u_mask, uv).b * 255.0 - 128.0) / u_mouthScale;
}

void main() {
    vec2 q = v_uv * u_size;
    vec2 p = q;

    // Mund: Unterlippe nach oben, Oberlippe etwas nach unten ziehen
    float crease = 0.0;
    if (u_mouth > 0.001) {
        p.y += mouthShift(v_uv) * u_mouth;
        // Lippenfuge dort, wo die Lippen aufeinandertreffen (Sprung in der Verschiebung)
        vec2 px = vec2(0.0, 1.2 / u_size.y);
        float jump = mouthShift(v_uv + px) - mouthShift(v_uv - px);
        crease = clamp((jump - 6.0) / 18.0, 0.0, 1.0) * smoothstep(0.6, 1.0, u_mouth);
    }

    // Nase: Skalierung um den Nasenmittelpunkt mit weichem Übergang
    vec2 d = (p - u_noseC) / u_noseR;
    float r2 = dot(d, d);
    if (r2 < 1.0) {
        float f = 1.0 - r2;
        f = f * f * (3.0 - 2.0 * f);
        float s = mix(1.0, u_nose, f);
        p = u_noseC + (p - u_noseC) / s;
    }
    vec4 color = texture2D(u_img, p / u_size);
    color.rgb *= mix(vec3(1.0), vec3(0.62, 0.45, 0.45), crease);

    // Augen: Augenweiß neu zeichnen, Iris + Pupille an die Blickposition setzen
    vec2 m = texture2D(u_mask, v_uv).rg;
    if (m.r > 0.004) {
        bool left = q.x < u_split;
        vec2 c0 = left ? u_irisL0 : u_irisR0;
        vec2 c = left ? u_irisL : u_irisR;
        float r = left ? u_radiusL : u_radiusR;
        vec3 eye = left ? u_scleraL : u_scleraR;
        // zu den Augenwinkeln/Rändern hin leicht rosig
        eye = mix(eye * vec3(0.97, 0.8, 0.8), eye, smoothstep(0.25, 0.95, m.g));
        // feine Unregelmäßigkeit, damit das Augenweiß nicht flach wirkt
        eye *= 0.97 + 0.03 * fract(sin(dot(floor(q), vec2(12.9898, 78.233))) * 43758.5453);

        vec2 rel = q - c;
        float dist = length(rel);
        float irisAlpha = 1.0 - smoothstep(r - 1.2, r + 0.6, dist);
        // Pupille weiten: innen gestaucht abtasten, die Iris dazwischen zusammenschieben
        float src = dist < u_pupil1
            ? dist * (u_pupil0 / u_pupil1)
            : u_pupil0 + (dist - u_pupil1) * (r - u_pupil0) / (r - u_pupil1);
        vec2 dir = dist > 0.0001 ? rel / dist : vec2(0.0);
        vec3 iris = texture2D(u_img, (c0 + dir * src) / u_size).rgb;
        // Pupille satt dunkel, damit sie auch vergrößert klar wirkt
        iris *= mix(1.0, 0.55, 1.0 - smoothstep(u_pupil1 - 1.5, u_pupil1 + 0.5, dist));
        // dunkler Rand der Iris (Limbus)
        iris *= mix(1.0, 0.7, smoothstep(r - 4.0, r, dist));
        eye = mix(eye, iris, irisAlpha);

        // Schatten der Lider: zum Rand der Öffnung hin dunkler …
        float shade = mix(0.55, 1.0, smoothstep(0.1, 0.9, m.g));
        // … und zusätzlich der Schatten, den das Oberlid nach unten wirft
        float above = texture2D(u_mask, v_uv - vec2(0.0, 7.0 / u_size.y)).g;
        shade *= mix(0.62, 1.0, smoothstep(0.2, 0.95, above));
        eye *= shade;

        color.rgb = mix(color.rgb, eye, m.r);
    }

    gl_FragColor = color;
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
    return shader;
}

function loadImage(src: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
    });
}

function uploadTexture(gl: WebGLRenderingContext, unit: number, image: HTMLImageElement, rawData = false) {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    // Datentexturen (Maske, Verschiebung) dürfen nicht farbraum-umgerechnet werden
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, rawData ? gl.NONE : gl.BROWSER_DEFAULT_WEBGL);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
}

/**
 * Hero-Porträt: Die Pupillen verfolgen den Mauszeiger, die Nase wird abwechselnd größer und kleiner.
 * Ohne WebGL bleibt das normale Hintergrundbild stehen.
 */
export default function HeroPortrait({className}: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    // Bis zu diesem Zeitpunkt hält sie nach einem Glibber-Treffer den Mund zu
    const hitUntil = useRef(0);
    const onHit = useCallback(() => {
        hitUntil.current = performance.now() + 2500;
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const gl = canvas.getContext("webgl", {premultipliedAlpha: false, alpha: true, antialias: true});
        if (!gl) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame = 0;
        let disposed = false;
        // Blickrichtung: -1 … 1 (0 = geradeaus in die Kamera)
        const target = {x: 0, y: 0};
        const look = {x: 0, y: 0};

        let program: WebGLProgram;
        try {
            program = gl.createProgram()!;
            gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
            gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        } catch {
            return;
        }
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(program, "a_pos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const u = (name: string) => gl.getUniformLocation(program, name);
        gl.uniform1i(u("u_img"), 0);
        gl.uniform1i(u("u_mask"), 1);
        gl.uniform2f(u("u_size"), IMG_W, IMG_H);
        gl.uniform1f(u("u_split"), SPLIT_X);
        gl.uniform2f(u("u_irisL0"), ...EYES[0].iris);
        gl.uniform2f(u("u_irisR0"), ...EYES[1].iris);
        gl.uniform1f(u("u_radiusL"), EYES[0].radius);
        gl.uniform1f(u("u_radiusR"), EYES[1].radius);
        gl.uniform3f(u("u_scleraL"), ...EYES[0].sclera);
        gl.uniform3f(u("u_scleraR"), ...EYES[1].sclera);
        gl.uniform2f(u("u_noseC"), NOSE_CENTER[0], NOSE_CENTER[1]);
        gl.uniform2f(u("u_noseR"), NOSE_RADIUS[0], NOSE_RADIUS[1]);
        gl.uniform1f(u("u_pupil0"), PUPIL_RADIUS);
        gl.uniform1f(u("u_pupil1"), PUPIL_RADIUS * PUPIL_SCALE);
        gl.uniform1f(u("u_mouthScale"), MOUTH_DISPLACEMENT_SCALE);
        const uIrisL = u("u_irisL");
        const uIrisR = u("u_irisR");
        const uNose = u("u_nose");
        const uMouth = u("u_mouth");
        // Mund: 0 = offen (Lächeln mit Zähnen), 1 = geschlossen
        let mouthTarget = 0;
        // eigener Rhythmus: abwechselnd lächeln (offen) und Mund zu
        let mouthSwitchAt = performance.now() + 1500 + Math.random() * 2500;
        const between = ([min, max]: number[]) => (min + Math.random() * (max - min)) * 1000;
        let mouth = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.round(canvas.clientWidth * dpr);
            const h = Math.round(canvas.clientHeight * dpr);
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            gl.viewport(0, 0, canvas.width, canvas.height);
        };

        const onPointer = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            // Punkt zwischen den Augen auf dem Bildschirm
            const ex = rect.left + ((EYES[0].iris[0] + EYES[1].iris[0]) / 2 / IMG_W) * rect.width;
            const ey = rect.top + ((EYES[0].iris[1] + EYES[1].iris[1]) / 2 / IMG_H) * rect.height;
            const reach = Math.max(rect.width, 200);
            target.x = Math.max(-1, Math.min(1, (e.clientX - ex) / reach));
            // senkrecht empfindlicher – der Bildschirm ist meist breiter als hoch
            target.y = Math.max(-1, Math.min(1, (e.clientY - ey) / (reach * 0.55)));
        };

        const irisPosition = (eye: Eye): [number, number] => {
            const mid = (eye.minX + eye.maxX) / 2;
            const half = (eye.maxX - eye.minX) / 2;
            const x = mid + look.x * half;
            const t = (x - eye.minX) / (eye.maxX - eye.minX);
            const baseY = eye.yAtMin + (eye.yAtMax - eye.yAtMin) * t;
            const y = baseY + (look.y < 0 ? look.y * EYE_UP : look.y * EYE_DOWN);
            return [x, y];
        };

        let lastTime = 0;
        const draw = (time: number) => {
            if (disposed) return;
            resize();
            // zeitbasierte Glättung – gleich schnell, egal mit wie vielen Bildern pro Sekunde
            const dt = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 0.016;
            lastTime = time;
            const eyeEase = 1 - Math.exp(-dt * 12);
            const mouthEase = 1 - Math.exp(-dt * 7);
            look.x += (target.x - look.x) * eyeEase;
            look.y += (target.y - look.y) * eyeEase;
            gl.uniform2f(uIrisL, ...irisPosition(EYES[0]));
            gl.uniform2f(uIrisR, ...irisPosition(EYES[1]));
            const phase = reduceMotion ? 0 : (1 - Math.cos((time / 1000) * (2 * Math.PI / NOSE_PERIOD))) / 2;
            gl.uniform1f(uNose, NOSE_MAX + (NOSE_MIN - NOSE_MAX) * phase);
            const now = performance.now();
            if (!reduceMotion && now >= mouthSwitchAt) {
                mouthTarget = mouthTarget ? 0 : 1;
                mouthSwitchAt = now + between(mouthTarget ? MOUTH_CLOSED_SECONDS : MOUTH_OPEN_SECONDS);
            }
            const wantMouth = now < hitUntil.current ? 1 : mouthTarget;
            mouth += (wantMouth - mouth) * mouthEase;
            gl.uniform1f(uMouth, mouth);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            frame = requestAnimationFrame(draw);
        };

        Promise.all([loadImage(SRC), loadImage(MASK)]).then(([image, mask]) => {
            if (disposed) return;
            uploadTexture(gl, 0, image);
            uploadTexture(gl, 1, mask, true);
            window.addEventListener("pointermove", onPointer, {passive: true});
            frame = requestAnimationFrame(draw);
            setReady(true);
        }).catch(() => {
            // Bild konnte nicht geladen werden – statisches Hintergrundbild bleibt sichtbar
        });

        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", onPointer);
        };
    }, []);

    return (
        <div ref={wrapperRef} className={className}
             style={{
                 backgroundImage: ready ? "none" : `url('${SRC}')`,
                 backgroundSize: "cover",
                 backgroundPosition: "center",
             }}>
            <canvas ref={canvasRef} aria-hidden className={cn("absolute inset-0 size-full", !ready && "invisible")}/>
            <GooSplats portraitRef={wrapperRef} onHit={onHit}/>
        </div>
    )
}
