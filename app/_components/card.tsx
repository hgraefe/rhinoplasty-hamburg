import {ArrowSmall, getTranslation} from "@/app/util";
import Image from "next/image";
import Link from "next/link";

export default function Card({lang, card}: { lang: string, card: { title: string, path: string } }) {
    return (
        <div className={"p-4 overflow-hidden"}>
            <Link href={card.path} className={"group"}>
                <div className="relative w-full xl:h-64 xl:rounded-t-lg overflow-hidden">
                    <Image
                        src={'/assets/cards/' + card.title + '.png'}
                        alt={card.title}
                        fill
                        priority
                        style={{objectFit: 'cover'}}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <div
                    className={"bg-primary xl:rounded-b-lg flex justify-between items-center text-light xl:h-12 xl:px-8"}>
                    <p className={"xl:text-2xl group-hover:underline"}>{getTranslation(lang, "card-" + card.title)}</p>
                    <ArrowSmall className={"xl:-translate-x-2 xl:duration-500 ease-in-out group-hover:translate-x-0"}/>
                </div>
            </Link>
        </div>
    )
}