import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {ChevronDown} from "lucide-react";
import {getTranslation} from "@/app/util";
import Link from "next/link";

const SUB_PAGES = [
    {slug: "septumplastik", key: "home-header-navbar-nose-correction-septumplasty"},
    {slug: "septorhinoplastik", key: "home-header-navbar-nose-correction-septorhinoplasty"},
    {slug: "nasenspitzenkorrektur", key: "home-header-navbar-nose-correction-nosetip-correction"},
    {slug: "nasenrueckenkorrektur", key: "home-header-navbar-nose-correction-nosespine-correction"},
    {slug: "revisionsoperation", key: "home-header-navbar-nose-correction-revisionsoperation"},
];

export default function NasenkorrekturDropdown({locale}: { locale: string }) {
    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger
                className={"group hover:font-bold hover:underline flex items-center text-base outline-none focus-visible:ring-2 focus-visible:ring-light rounded-sm"}>
                {getTranslation(locale, "home-header-navbar-nose-correction")}
                <ChevronDown aria-hidden className={"duration-500 ease-in-out group-hover:rotate-[360deg]"}/>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem asChild className={"hover:cursor-pointer"}>
                    <Link href={`/${locale}/nasenkorrektur`}>
                        {getTranslation(locale, "home-header-navbar-nose-correction-overview")}
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator/>
                {SUB_PAGES.map(page => (
                    <DropdownMenuItem key={page.slug} asChild className={"hover:cursor-pointer"}>
                        <Link href={`/${locale}/nasenkorrektur/${page.slug}`}>
                            {getTranslation(locale, page.key)}
                        </Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
