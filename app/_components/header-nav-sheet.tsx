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
    //TODO: Fix the bug where the content gets pushed to the left when the Sheet is opened (only on small and medium mobile)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <button className={"h-[1.375rem]"}>
                    <Menu/>
                </button>
            </SheetTrigger>
            <SheetContent className={"flex flex-col m-0 text-primary"}>
                <SheetHeader className={"text-start"}>
                    <SheetTitle className={"text-2xl"}>Navigation</SheetTitle>
                    <SheetDescription hidden>
                        Navigation
                    </SheetDescription>
                </SheetHeader>
                <div className={"flex flex-col flex-grow w-full px-2 pt-6 space-y-2"}>
                    <Link href={`/${locale}`} onClick={() => setOpen(false)} as={`/${locale}`}
                          className={`${path === "/de" || path === "/en" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-home")}
                    </Link>
                    <Link href={`/${locale}/nasenkorrektur`} onClick={() => setOpen(false)}
                          as={`/${locale}/nasenkorrektur`}
                          className={`${path.startsWith("/de/nasenkorrektur") || path.startsWith("/en/nasenkorrektur") ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-nose-correction")}
                    </Link>
                    <div className={"flex flex-col pl-4 space-y-2"}>
                        <Link href={`/${locale}/nasenkorrektur/septumplastik`} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/septumplastik`}
                              className={`${path === "/de/nasenkorrektur/septumplastik" || path === "/en/nasenkorrektur/septumplastik" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-septumplasty")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/septorhinoplastik`} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/septorhinoplastik`}
                              className={`${path === "/de/nasenkorrektur/septorhinoplastik" || path === "/en/nasenkorrektur/septorhinoplastik" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-septorhinoplasty")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`}
                              className={`${path === "/de/nasenkorrektur/nasenspitzenkorrektur" || path === "/en/nasenkorrektur/nasenspitzenkorrektur" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-nosetip-correction")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`}
                              className={`${path === "/de/nasenkorrektur/nasenrueckenkorrektur" || path === "/en/nasenkorrektur/nasenrueckenkorrektur" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-nosespine-correction")}
                        </Link>
                        <Link href={`/${locale}/nasenkorrektur/revisionsoperation`} onClick={() => setOpen(false)}
                              as={`/${locale}/nasenkorrektur/revisionsoperation`}
                              className={`${path === "/de/nasenkorrektur/revisionsoperation" || path === "/en/nasenkorrektur/revisionsoperation" ? "font-bold" : ""} w-full border-b`}>
                            {getTranslation(locale, "home-header-navbar-nose-correction-revisionsoperation")}
                        </Link>
                    </div>
                    <Link href={`/${locale}/curriculum-vitae`} onClick={() => setOpen(false)} as={`/${locale}/curriculum-vitae`}
                          className={`${path === "/de/curriculum-vitae" || path === "/en/curriculum-vitae" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-curriculum-vitae")}
                    </Link>
                    <Link href={`/${locale}/ablauf`} onClick={() => setOpen(false)} as={`/${locale}/ablauf`}
                          className={`${path === "/de/ablauf" || path === "/en/ablauf" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-process")}
                    </Link>
                    <Link href={`/${locale}/kontakt`} onClick={() => setOpen(false)} as={`/${locale}/kontakt`}
                          className={`${path === "/de/kontakt" || path === "/en/kontakt" ? "font-bold" : ""} w-full border-b`}>
                        {getTranslation(locale, "home-header-navbar-contact")}
                    </Link>
                </div>
                <SheetFooter className={"flex flex-row w-full justify-end"}>
                    <HeaderLocaleButtons locale={locale}/>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}