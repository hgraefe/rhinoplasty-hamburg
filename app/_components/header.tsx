import Link from "next/link";
import HeaderLocaleButtons from "@/app/_components/header-locale-buttons";
import {getTranslation} from "@/app/util";
import NasenkorrekturDropdown from "@/app/_components/nasenkorrektur-dropdown";
import HeaderNavSheet from "@/app/_components/header-nav-sheet";

export default function Header({locale}: { locale: string }) {
    return (
        <header
            className={"sticky top-0 z-50 text-light bg-primary justify-center w-full items-center grid gap-[5px] grid-cols-s md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl h-14 lg:h-20 xl:p-2"}>
            <div className={"flex col-span-12 justify-between"}>
                <div className={"flex items-end"}>
                    <Link href={`/${locale}`} className={"flex items-center space-x-2 xl:space-x-4"} as={`/${locale}`}>
                        {/*<Image src={"/assets/logo-small.png"} alt={"logo-small"} width={112} height={50}*/}
                        {/*       className={"h-[1.375rem] w-[3.125rem] lg:h-[50px] lg:w-28 rounded-lg"}/>*/}
                        <h1 className={"text-2xl lg:text-4xl font-bold"}>Dr. Graefe</h1>
                    </Link>
                </div>
                <div className={"flex items-end justify-end"}>
                    <div className={"lg:hidden"}>
                        <HeaderNavSheet locale={locale}/>
                    </div>
                    <nav className={"hidden lg:flex lg:space-x-6 items-end"}>
                        <div className={"flex lg:space-x-6 lg:pb-1"}>
                            <Link href={`/${locale}`} className={"hover:font-bold hover:underline"} as={`/${locale}`}>
                                {getTranslation(locale, "home-header-navbar-home")}
                            </Link>
                            <NasenkorrekturDropdown locale={locale}/>
                            {/*<Link href={`/${locale}/botox`} className={"hover:font-bold hover:underline"} as={`/${locale}/botox`}>*/}
                            {/*    {getTranslation(locale, "home-header-navbar-botox")}*/}
                            {/*</Link>*/}
                            <Link href={`/${locale}/curriculum-vitae`} className={"hover:font-bold hover:underline"}
                                  as={`/${locale}/curriculum-vitae`}>
                                {getTranslation(locale, "home-header-navbar-curriculum-vitae")}
                            </Link>
                            <Link href={`/${locale}/ablauf`} className={"hover:font-bold hover:underline"} as={`/${locale}/ablauf`}>
                                {getTranslation(locale, "home-header-navbar-process")}
                            </Link>
                        </div>
                        <div className={"flex flex-col items-center"}>
                            <HeaderLocaleButtons locale={locale}/>
                            <Link href={`/${locale}/kontakt`} as={`/${locale}/kontakt`}>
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