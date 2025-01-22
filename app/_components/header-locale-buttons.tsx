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
        <div className={"flex xl:space-x-2 xl:pb-1"}>
            <Link href={replaceLocale('en')}
                  className={`${locale === 'en' ? 'underline' : ''} hover:font-bold hover:underline`}>EN</Link>
            <p className={"font-bold"}>|</p>
            <Link href={replaceLocale('de')}
                  className={`${locale === 'de' ? 'underline' : ''} hover:font-bold hover:underline`}>DE</Link>
        </div>
    )
}