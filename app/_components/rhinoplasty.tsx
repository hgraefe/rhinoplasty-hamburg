import PageTitle, {SECTION_TITLE} from "@/app/_components/page-title";
import {FaqJsonLd} from "@/app/_components/json-ld";
import {getText, getTranslation} from "@/app/util";
import WithExperienceYears from "@/app/_components/experience-years";

export default function Rhinoplasty({lang}: { lang: string }) {
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <FaqJsonLd lang={lang} prefix={"rhinoplasty-section-2"} count={8}/>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <PageTitle>{getTranslation(lang, "rhinoplasty")}</PageTitle>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className={SECTION_TITLE}>
                        {getTranslation(lang, "rhinoplasty-section-1-title")}
                    </h3>
                    <div>
                        <p className="lg:columns-2 lg:gap-12">
                            <WithExperienceYears text={getText(lang, "rhinoplasty-section-1-content")}/>
                        </p>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className={SECTION_TITLE}>
                        {getTranslation(lang, "rhinoplasty-section-2-title")}
                    </h3>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-1")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-1")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-2")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-2")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-3")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-3")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-4")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-4")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-5")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-5")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-6")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-6")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-7")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-7")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "rhinoplasty-section-2-question-8")}
                        </h4>
                        <p className="">
                            {getTranslation(lang, "rhinoplasty-section-2-answer-8")}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}