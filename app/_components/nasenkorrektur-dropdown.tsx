'use client'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {ChevronDown} from "lucide-react";
import {getTranslation} from "@/app/util";
import NavLink, {useIsActive} from "@/app/_components/nav-link";

const SUB_PAGES = [
    {slug: "septumplastik", key: "home-header-navbar-nose-correction-septumplasty"},
    {slug: "septorhinoplastik", key: "home-header-navbar-nose-correction-septorhinoplasty"},
    {slug: "nasenspitzenkorrektur", key: "home-header-navbar-nose-correction-nosetip-correction"},
    {slug: "nasenrueckenkorrektur", key: "home-header-navbar-nose-correction-nosespine-correction"},
    {slug: "revisionsoperation", key: "home-header-navbar-nose-correction-revisionsoperation"},
];

// Aktueller Eintrag im aufgeklappten Menü: goldener Balken links und leicht hinterlegt
const itemClass = "hover:cursor-pointer aria-[current=page]:bg-gold/20 aria-[current=page]:font-semibold aria-[current=page]:shadow-[inset_2px_0_0_theme(colors.gold-dark)]";

export default function NasenkorrekturDropdown({locale}: { locale: string }) {
    // Menüpunkt gilt als aktiv auf der Übersicht und auf jeder Unterseite
    const sectionActive = useIsActive(`/${locale}/nasenkorrektur`, true);

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger aria-current={sectionActive ? "page" : undefined}
                className={"group nav-link flex items-center text-base"}>
                {getTranslation(locale, "home-header-navbar-nose-correction")}
                <ChevronDown aria-hidden className={"motion-safe:transition-transform duration-300 ease-out group-hover:rotate-180 group-data-[state=open]:rotate-180"}/>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem asChild className={itemClass}>
                    <NavLink href={`/${locale}/nasenkorrektur`}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-overview")}
                    </NavLink>
                </DropdownMenuItem>
                <DropdownMenuSeparator/>
                {SUB_PAGES.map(page => (
                    <DropdownMenuItem key={page.slug} asChild className={itemClass}>
                        <NavLink href={`/${locale}/nasenkorrektur/${page.slug}`}>
                            {getTranslation(locale, page.key)}
                        </NavLink>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
