import Card from "@/app/_components/card";
import {getTranslation} from "@/app/util";

export default function Cards({lang, title, cards}: {
    lang: string,
    title: string,
    cards: { title: string, path: string }[]
}) {
    return (
        <section id={title}
                 className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center py-default"}>
            <div className={"col-span-12 flex flex-col items-center"}>
                <div className={"lg:w-[90%]"}>
                    <h3 className={"text-3xl lg:text-4xl font-bold"}>{getTranslation(lang, "cards-title-" + title)}</h3>
                    <div className={"grid grid-cols-2 lg:grid-cols-3"}>
                        {cards.map((card, index) => (
                            <Card key={index} lang={lang} card={card}/>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}