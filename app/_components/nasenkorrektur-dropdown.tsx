import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,} from "@/components/ui/dropdown-menu"
import {ChevronDown} from "lucide-react";
import {getTranslation} from "@/app/util";
import Link from "next/link";

export default function NasenkorrekturDropdown({locale}: { locale: string }) {
    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild className={"group"}>
                <p className={"hover:font-bold hover:underline hover:cursor-pointer flex text-base"}>
                    {getTranslation(locale, "home-header-navbar-nose-correction")}
                    <ChevronDown className={"duration-500 ease-in-out group-hover:rotate-[360deg]"}/>
                </p>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <Link href={`/${locale}/nasenkorrektur/septumplastik`} as={`/${locale}/nasenkorrektur/septumplastik`}>
                    <DropdownMenuItem className={"hover:cursor-pointer"}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-septumplasty")}
                    </DropdownMenuItem>
                </Link>
                <Link href={`/${locale}/nasenkorrektur/septorhinoplastik`}
                      as={`/${locale}/nasenkorrektur/septorhinoplastik`}>
                    <DropdownMenuItem className={"hover:cursor-pointer"}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-septorhinoplasty")}
                    </DropdownMenuItem>
                </Link>
                <Link href={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`}
                      as={`/${locale}/nasenkorrektur/nasenspitzenkorrektur`}>
                    <DropdownMenuItem className={"hover:cursor-pointer"}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-nosetip-correction")}
                    </DropdownMenuItem>
                </Link>
                <Link href={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`}
                      as={`/${locale}/nasenkorrektur/nasenrueckenkorrektur`}>
                    <DropdownMenuItem className={"hover:cursor-pointer"}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-nosespine-correction")}
                    </DropdownMenuItem>
                </Link>
                <Link href={`/${locale}/nasenkorrektur/revisionsoperation`}
                      as={`/${locale}/nasenkorrektur/revisionsoperation`}>
                    <DropdownMenuItem className={"hover:cursor-pointer"}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-revisionsoperation")}
                    </DropdownMenuItem>
                </Link>
            </DropdownMenuContent>
        </DropdownMenu>

    )
}