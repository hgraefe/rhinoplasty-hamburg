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
import {normalizePath} from "@/app/_components/nav-link";

const SUB_PAGES: [string, string][] = [
    ["septumplastik", "home-header-navbar-nose-correction-septumplasty"],
    ["septorhinoplastik", "home-header-navbar-nose-correction-septorhinoplasty"],
    ["nasenspitzenkorrektur", "home-header-navbar-nose-correction-nosetip-correction"],
    ["nasenrueckenkorrektur", "home-header-navbar-nose-correction-nosespine-correction"],
    ["revisionsoperation", "home-header-navbar-nose-correction-revisionsoperation"],
];

export default function HeaderNavSheet({locale}: { locale: string }) {
    const path = normalizePath(usePathname() ?? "");
    const [open, setOpen] = useState(false);

    // Aktuelle Seite: goldener Balken links, halbfett. Mit section auch auf allen Unterseiten.
    const link = (sub: string, key: string, section = false) => {
        const href = `/${locale}${sub}`;
        const active = path === href || (section && path.startsWith(href + "/"));
        return (
            <Link key={href} href={href} hrefLang={locale} onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${active ? "font-semibold border-l-2 border-l-gold-dark bg-gold/15 pl-2" : ""} w-full border-b py-0.5`}>
                {getTranslation(locale, key)}
            </Link>
        );
    };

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
                    {link("", "home-header-navbar-home")}
                    {link("/nasenkorrektur", "home-header-navbar-nose-correction", true)}
                    <div className={"flex flex-col pl-4 space-y-2"}>
                        {SUB_PAGES.map(([slug, key]) => link(`/nasenkorrektur/${slug}`, key))}
                    </div>
                    {link("/dr-graefe", "home-header-navbar-curriculum-vitae")}
                    {link("/ablauf", "home-header-navbar-process")}
                    {link("/kontakt", "home-header-navbar-contact")}
                </nav>
                <SheetFooter className={"flex flex-row w-full justify-end"}>
                    <HeaderLocaleButtons locale={locale}/>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}