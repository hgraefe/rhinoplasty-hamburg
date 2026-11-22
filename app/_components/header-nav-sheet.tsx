'use client'

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import Link from "next/link";
import {getTranslation} from "@/app/util";
import {Menu} from "lucide-react";
import {usePathname} from "next/navigation";
import {useState} from "react";
import HeaderLocaleButtons from "@/app/_components/header-locale-buttons";

export default function HeaderNavSheet({locale}: { locale: string }) {
    const path = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <button className={"h-[1.375rem]"} aria-label={locale === "de" ? "Menü öffnen" : "Open menu"}>
                    <Menu aria-hidden/>
                </button>
            </SheetTrigger>
            <SheetContent className={"flex flex-col m-0 text-primary"}>
                <SheetHeader className={"text-start"}>
                    <SheetTitle className={"text-2xl"}>Navigation</SheetTitle>
                    <SheetDescription hidden>
                        Navigation
                    </SheetDescription>
                </SheetHeader>
                <nav className={"flex flex-col flex-grow w-full px-2 pt-6 space-y-2"}>
                    <Link href={`/${locale}`} hrefLang={locale} onClick={() => setOpen(false)} as={`/${locale}`}
                          className={`${path === "/de" || path === "/en" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-home")}
                    </Link>
                    <Link href={`/${locale}/nasenkorrektur`} hrefLang={locale} onClick={() => setOpen(false)}
                          as={`/${locale}/nasenkorrektur`}
                          className={`${path.startsWith("/de/nasenkorrektur") || path.startsWith("/en/nasenkorrektur") ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-nose-correction")}
                    </Link>
                    <div className={"flex flex-col pl-4 space-y-2"}>
                        <Link href={`/${locale}/nasenkorrektur/septumplastik`} hrefLang={locale} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/septumplastik`}
                              className={`${path === "/de/nasenkorrektur/septumplastik" || path === "/en/nasenkorrektur/septumplastik" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-septumplasty")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/septorhinoplastik`} hrefLang={locale} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/septorhinoplastik`}
                              className={`${path === "/de/nasenkorrektur/septorhinoplastik" || path === "/en/nasenkorrektur/septorhinoplastik" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-septorhinoplasty")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`} hrefLang={locale} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`}
                              className={`${path === "/de/nasenkorrektur/nasenspitzenkorrektur" || path === "/en/nasenkorrektur/nasenspitzenkorrektur" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-nosetip-correction")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`} hrefLang={locale} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`}
                              className={`${path === "/de/nasenkorrektur/nasenrueckenkorrektur" || path === "/en/nasenkorrektur/nasenrueckenkorrektur" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-nosespine-correction")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/revisionsoperation`} hrefLang={locale} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/revisionsoperation`}
                              className={`${path === "/de/nasenkorrektur/revisionsoperation" || path === "/en/nasenkorrektur/revisionsoperation" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-revisionsoperation")}
                        </Link>
                    </div>
                    <Link href={`/${locale}/dr-graefe`} hrefLang={locale} onClick={() => setOpen(false)} as={`/${locale}/dr-graefe`}
                          className={`${path === "/de/dr-graefe" || path === "/en/dr-graefe" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-curriculum-vitae")}
                    </Link>
                    <Link href={`/${locale}/ablauf`} hrefLang={locale} onClick={() => setOpen(false)} as={`/${locale}/ablauf`}
                          className={`${path === "/de/ablauf" || path === "/en/ablauf" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-process")}
                    </Link>
                    <Link href={`/${locale}/kontakt`} hrefLang={locale} onClick={() => setOpen(false)} as={`/${locale}/kontakt`}
                          className={`${path === "/de/kontakt" || path === "/en/kontakt" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-contact")}
                    </Link>
                </nav>
                <SheetFooter className={"flex flex-row w-full justify-end"}>
                    <HeaderLocaleButtons locale={locale}/>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}