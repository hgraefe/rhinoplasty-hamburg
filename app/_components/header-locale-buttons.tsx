'use client'

import {usePathname} from "next/navigation";
import Link from "next/link";

export default function HeaderLocaleButtons({locale}: { locale: string }) {
    const pathname = usePathname()

    const replaceLocale = (newLocale: string) => {
        const segments = pathname.split('/');
        if (segments[1] === 'en' || segments[1] === 'de') {
            segments[1] = newLocale;
        } else {
            segments.splice(1, 0, newLocale);
        }
        return segments.join('/');
    };

    return (
        <div className={"flex items-center space-x-2"}>
            {locale === 'en' ? (
                <p aria-current={"true"} className={"font-semibold underline decoration-gold-dark underline-offset-4 text-base"}>EN</p>
            ) : (
                <Link href={replaceLocale('en')} hrefLang={"en"}
                      className={"nav-link"}>EN</Link>
            )}
            <p aria-hidden className={"text-base opacity-40"}>|</p>
            {locale === 'de' ? (
                <p aria-current={"true"} className={"font-semibold underline decoration-gold-dark underline-offset-4 text-base"}>DE</p>
            ) : (
                <Link href={replaceLocale('de')} hrefLang={"de"}
                      className={"nav-link"}>DE</Link>
            )}
        </div>
    )
}