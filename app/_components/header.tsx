import Image from "next/image";
import Link from "next/link";
import HeaderLocaleButtons from "@/app/_components/header-locale-buttons";
import {getTranslation} from "@/app/util";
import NasenkorrekturDropdown from "@/app/_components/nasenkorrektur-dropdown";

export default function Header({locale}: { locale: string }) {
    return (
        <header className={"text-light bg-primary grid xl:grid-cols-xl xl:gap-5 justify-center w-full xl:h-20 xl:p-2"}>
            <div className={"flex col-span-12 justify-between"}>
                <div className={"flex items-end"}>
                    <Link href={`/${locale}`} className={"flex items-center xl:space-x-4"}>
                        <Image src={"/assets/logo-small.png"} alt={"logo-small"} width={112} height={50}
                               className={"h-[50px] rounded-lg"}/>
                        <h1 className={"xl:text-4xl font-bold"}>Dr. Graefe</h1>
                    </Link>
                </div>
                <div className={"flex items-end justify-end"}>
                    <nav className={"flex xl:space-x-6 items-end"}>
                        <div className={"flex xl:space-x-6 xl:pb-1"}>
                            <Link href={`/${locale}`} className={"hover:font-bold hover:underline"}>
                                {getTranslation(locale, "home-header-navbar-home")}
                            </Link>
                            <NasenkorrekturDropdown locale={locale}/>
                            <Link href={`/${locale}/dr-graefe`} className={"hover:font-bold hover:underline"}>
                                {getTranslation(locale, "home-header-navbar-about-dr-graefe")}
                            </Link>
                            <Link href={`/${locale}/ablauf`} className={"hover:font-bold hover:underline"}>
                                {getTranslation(locale, "home-header-navbar-process")}
                            </Link>
                        </div>
                        <div className={"flex flex-col items-center"}>
                            <HeaderLocaleButtons locale={locale}/>
                            <Link href={`/${locale}/kontakt`}>
                                <button
                                    className={"xl:px-4 xl:py-1 text-primary bg-light rounded-2xl hover:bg-[#CECDCD]"}>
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