'use client'

import {ReactNode, useEffect, useRef, useState} from "react";
import {cn} from "@/lib/utils";

/**
 * Blendet Inhalte beim Hineinscrollen weich ein.
 * Bei "Bewegung reduzieren" (prefers-reduced-motion) ist alles sofort sichtbar.
 */
export default function Reveal({children, className, delay = 0, from = "bottom", immediate = false}: {
    children: ReactNode,
    className?: string,
    delay?: number,
    from?: "bottom" | "left" | "right",
    /** Für Inhalte im ersten Bildschirm: reine CSS-Animation, sichtbar auch bevor JavaScript geladen ist */
    immediate?: boolean,
}) {
    if (immediate) {
        return (
            <div data-reveal style={{animationDelay: `${delay}ms`}}
                 className={cn("motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-8 motion-safe:duration-700 motion-safe:fill-mode-both", className)}>
                {children}
            </div>
        )
    }
    return <ScrollReveal className={className} delay={delay} from={from}>{children}</ScrollReveal>;
}

function ScrollReveal({children, className, delay, from}: {
    children: ReactNode,
    className?: string,
    delay: number,
    from: "bottom" | "left" | "right",
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, {threshold: 0.15, rootMargin: "0px 0px -8% 0px"});
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const hidden = {
        bottom: "motion-safe:translate-y-10",
        left: "motion-safe:-translate-x-10",
        right: "motion-safe:translate-x-10",
    }[from];

    return (
        <div ref={ref} data-reveal style={{transitionDelay: `${delay}ms`}}
             className={cn(
                 "motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out",
                 visible ? "opacity-100 translate-x-0 translate-y-0" : cn("motion-safe:opacity-0", hidden),
                 className
             )}>
            {children}
        </div>
    )
}
