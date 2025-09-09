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
        <div className={"flex space-x-2 lg:pb-1"}>
            {locale === 'en' ? (
                <p className={'underline text-light-sub text-base'}>EN</p>
            ) : (
                <Link href={replaceLocale('en')} hrefLang={"en"}
                      className={`hover:font-extrabold hover:underline`}>EN</Link>
            )}
            <p className={"font-bold text-base"}>|</p>
            {locale === 'de' ? (
                <p className={'underline text-light-sub text-base'}>DE</p>
            ) : (
                <Link href={replaceLocale('de')} hrefLang={"de"}
                      className={`hover:font-extrabold hover:underline`}>DE</Link>
            )}
        </div>
    )
}