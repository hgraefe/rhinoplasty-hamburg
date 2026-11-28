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
                    className={"bg-light border border-primary/10 rounded-xl flex justify-between items-center text-primary h-12 px-3 md:h-12 md:px-4 xl:h-14 xl:px-5 shadow-sm motion-safe:transition-[transform,box-shadow,background-color] motion-safe:duration-300 group-hover:bg-white motion-safe:group-hover:-translate-y-1 group-hover:shadow-[0_12px_28px_-12px_rgba(12,36,29,0.3)]"}>
                    <p className={"hidden md:block text-base md:text-lg xl:text-2xl"}>{getTranslation(lang, "card-" + card.title)}</p>
                    <p className={"md:hidden text-base md:text-lg xl:text-2xl"}>{getTranslation(lang, "card-" + card.title + "-small")}</p>
                    <ArrowSmall
                        className={"hidden md:inline text-gold-dark motion-safe:transition-transform motion-safe:duration-300 -translate-x-1 group-hover:translate-x-1"}/>
                </div>
            </Link>
        </div>
    )
}