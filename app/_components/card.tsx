import {ArrowSmall, getTranslation} from "@/app/util";
import Link from "next/link";

export default function Card({lang, card}: { lang: string, card: { title: string, path: string } }) {
    return (
        <div className={"p-4 overflow-hidden"}>
            <Link href={card.path} className={"group"}>
                {/*<div className="relative w-full rounded-t-lg h-28 md:h-52 lg:h-52 xl:h-64 overflow-hidden">*/}
                {/*    <Image*/}
                {/*        className={"group-hover:scale-105 transition-transform duration-500 ease-in-out"}*/}
                {/*        src={'/assets/cards/' + card.title + '.png'}*/}
                {/*        alt={card.title}*/}
                {/*        fill*/}
                {/*        priority*/}
                {/*        style={{objectFit: 'cover'}}*/}
                {/*        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"*/}
                {/*    />*/}
                {/*</div>*/}
                <div
                    className={"bg-primary rounded-lg flex justify-between items-center text-light h-12 px-2 md:h-10 md:px-3 xl:h-12 xl:px-4"}>
                    <p className={"hidden md:block text-base md:text-lg xl:text-2xl group-hover:underline"}>{getTranslation(lang, "card-" + card.title)}</p>
                    <p className={"md:hidden text-base md:text-lg xl:text-2xl group-hover:underline"}>{getTranslation(lang, "card-" + card.title + "-small")}</p>
                    <ArrowSmall
                        className={"hidden md:inline xl:-translate-x-2 xl:duration-500 ease-in-out group-hover:translate-x-0"}/>
                </div>
            </Link>
        </div>
    )
}