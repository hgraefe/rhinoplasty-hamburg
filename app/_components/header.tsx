import Link from "next/link";
import HeaderLocaleButtons from "@/app/_components/header-locale-buttons";
import {getTranslation} from "@/app/util";
import NasenkorrekturDropdown from "@/app/_components/nasenkorrektur-dropdown";
import HeaderNavSheet from "@/app/_components/header-nav-sheet";
import Image from "next/image";
import NavLink from "@/app/_components/nav-link";
import HeaderDecoration from "@/app/_components/header-decoration";

export default function Header({locale}: { locale: string }) {
    return (
        <header
            className={"sticky top-0 z-50 text-primary bg-light/95 backdrop-blur border-b border-primary/10 shadow-[0_1px_12px_-6px_rgba(12,36,29,0.25)] justify-center w-full items-center grid gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl h-14 lg:h-20"}>
            <div className={"flex col-span-12 justify-between"}>
                <div className={"flex items-center"}>
                    <Link href={`/${locale}`} hrefLang={locale} className={"flex items-center space-x-2 xl:space-x-4"} as={`/${locale}`}>
                        <div className="relative aspect-[1013/462] h-12 lg:h-[4.25rem]">
                            <Image
                                src="/assets/logo-graefe-dark-v2.webp"
                                alt="Dr. Graefe – Rhinoplastik Hamburg"
                                fill
                                className="object-contain"
                            />
                        </div>
                        {/*<h1 className={"text-2xl lg:text-4xl font-bold"}>Dr. Graefe</h1>*/}
                    </Link>
                </div>
                {/* Saisonale Deko zwischen Logo und Menü: Weihnachten, Silvester (siehe header-decoration.tsx) */}
                <HeaderDecoration/>
                <div className={"flex items-center justify-end"}>
                    <div className={"lg:hidden"}>
                        <HeaderNavSheet locale={locale}/>
                    </div>
                    {/* Alles auf einer Linie, vertikal mittig zum Logo */}
                    <nav className={"hidden lg:flex lg:space-x-8 items-center"}>
                        <div className={"flex items-center lg:space-x-6"}>
                            <NavLink href={`/${locale}`} hrefLang={locale} className={"nav-link"}>
                                {getTranslation(locale, "home-header-navbar-home")}
                            </NavLink>
                            <NasenkorrekturDropdown locale={locale}/>
                            <NavLink href={`/${locale}/dr-graefe`} hrefLang={locale} className={"nav-link"}>
                                {getTranslation(locale, "home-header-navbar-curriculum-vitae")}
                            </NavLink>
                            <NavLink href={`/${locale}/ablauf`} hrefLang={locale} className={"nav-link"}>
                                {getTranslation(locale, "home-header-navbar-process")}
                            </NavLink>
                        </div>
                        <div className={"flex items-center space-x-6"}>
                            <HeaderLocaleButtons locale={locale}/>
                            <NavLink href={`/${locale}/kontakt`} hrefLang={locale}
                                  className={"btn btn-dark btn-sm"}>
                                {getTranslation(locale, "home-header-navbar-contact")}
                            </NavLink>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
}