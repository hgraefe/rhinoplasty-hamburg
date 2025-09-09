import Link from "next/link";
import HeaderLocaleButtons from "@/app/_components/header-locale-buttons";
import {getTranslation} from "@/app/util";
import NasenkorrekturDropdown from "@/app/_components/nasenkorrektur-dropdown";
import HeaderNavSheet from "@/app/_components/header-nav-sheet";
import Image from "next/image";

export default function Header({locale}: { locale: string }) {
    return (
        <header
            className={"sticky top-0 z-50 text-light bg-primary justify-center w-full items-center grid gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl h-14 lg:h-20 xl:p-2"}>
            <div className={"flex col-span-12 justify-between"}>
                <div className={"flex items-center"}>
                    <Link href={`/${locale}`} hrefLang={locale} className={"flex items-center space-x-2 xl:space-x-4"} as={`/${locale}`}>
                        <div className="relative aspect-[3376/1213] min-w-32 lg:min-w-44 h-full">
                            <Image
                                src="/assets/Logo.PNG"
                                alt="logo-small"
                                fill
                                className="object-contain"
                            />
                        </div>
                        {/*<h1 className={"text-2xl lg:text-4xl font-bold"}>Dr. Graefe</h1>*/}
                    </Link>
                </div>
                <div className={"flex items-end justify-end"}>
                    <div className={"lg:hidden"}>
                        <HeaderNavSheet locale={locale}/>
                    </div>
                    <nav className={"hidden lg:flex lg:space-x-6 items-end"}>
                        <div className={"flex lg:space-x-6 lg:pb-1"}>
                            <Link href={`/${locale}`} hrefLang={locale} className={"hover:font-bold hover:underline"} as={`/${locale}`}>
                                {getTranslation(locale, "home-header-navbar-home")}
                            </Link>
                            <NasenkorrekturDropdown locale={locale}/>
                            <Link href={`/${locale}/dr-graefe`} hrefLang={locale} className={"hover:font-bold hover:underline"}
                                  as={`/${locale}/dr-graefe`}>
                                {getTranslation(locale, "home-header-navbar-curriculum-vitae")}
                            </Link>
                            <Link href={`/${locale}/ablauf`} hrefLang={locale} className={"hover:font-bold hover:underline"}
                                  as={`/${locale}/ablauf`}>
                                {getTranslation(locale, "home-header-navbar-process")}
                            </Link>
                        </div>
                        <div className={"flex flex-col items-center"}>
                            <HeaderLocaleButtons locale={locale}/>
                            <Link href={`/${locale}/kontakt`} hrefLang={locale} as={`/${locale}/kontakt`}>
                                <button
                                    className={"lg:px-4 lg:py-1 text-primary bg-light rounded-2xl hover:bg-[#CECDCD]"}>
                                    {getTranslation(locale, "home-header-navbar-contact")}
                                </button>
                            </Link>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
}