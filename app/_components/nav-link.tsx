'use client'

import Link from "next/link";
import {usePathname} from "next/navigation";
import {ComponentProps} from "react";

/** Pfad ohne abschließenden Schrägstrich (der Static Export liefert z. B. "/de/ablauf/"). */
export function normalizePath(path: string) {
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/**
 * true, wenn `href` die aktuelle Seite ist.
 * Mit `section` zählt auch jede Unterseite (z. B. alle Seiten unter /de/nasenkorrektur).
 */
export function useIsActive(href: string, section = false) {
    const current = normalizePath(usePathname() ?? "");
    const target = normalizePath(href);
    return current === target || (section && current.startsWith(target + "/"));
}

/** Menülink, der sich selbst als aktuelle Seite markiert (aria-current="page"). */
export default function NavLink({href, section, ...props}: ComponentProps<typeof Link> & { href: string, section?: boolean }) {
    const active = useIsActive(href, section);
    return <Link href={href} aria-current={active ? "page" : undefined} {...props}/>;
}
