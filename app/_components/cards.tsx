import Card from "@/app/_components/card";
import {getTranslation} from "@/app/util";

export default function Cards({lang, title, cards}: {
    lang: string,
    title: string,
    cards: { title: string, path: string }[]
}) {
    return (
        <section id={title}
                 className={"grid xl:grid-cols-xl xl:gap-5 justify-center xl:my-32"}>
            <h3 className={"col-span-12 font-bold xl:text-4xl"}>{getTranslation(lang, "cards-title-" + title)}</h3>
            <div className={"col-span-12 grid grid-cols-3"}>
                {cards.map((card, index) => (
                    <Card key={index} lang={lang} card={card}/>
                ))}
            </div>
        </section>
    )
}