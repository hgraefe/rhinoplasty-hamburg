import {getTranslation} from "@/app/util";

export default function NoseSpineCorrection({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h3 className={"text-4xl lg:text-5xl font-bold"}>{getTranslation(lang, "nosespine-correction")}</h3>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "nosespine-correction-section-1-title")}
                    </h3>
                    <div>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg lg:columns-2 lg:gap-12">
                            {getTranslation(lang, "nosespine-correction-section-1-content")}
                        </p>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <div className={"space-x-6 lg:space-x-10 w-full flex"}>
                        <h3 className="text-3xl lg:text-4xl font-bold w-1/2">
                            {getTranslation(lang, "nosespine-correction-section-1.1-title")}
                        </h3>
                        <h3 className="text-3xl lg:text-4xl font-bold w-1/2">
                            {getTranslation(lang, "nosespine-correction-section-1.2-title")}
                        </h3>
                    </div>
                    <div className={"space-x-6 lg:space-x-10 w-full flex text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <div className={"w-1/2"}>
                            <p className="">
                                {getTranslation(lang, "nosespine-correction-section-1.1-content-1")}
                            </p>
                            <ul className={"list-disc pl-5 ml-5"}>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.1-content-2.1")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.1-content-2.2")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.1-content-2.3")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.1-content-2.4")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.1-content-2.5")}
                                </li>
                            </ul>
                            <p className="">
                                {getTranslation(lang, "nosespine-correction-section-1.1-content-3")}
                            </p>
                        </div>
                        <div className={"w-1/2"}>
                            <p className="">
                                {getTranslation(lang, "nosespine-correction-section-1.2-content-1")}
                            </p>
                            <ul className={"list-disc pl-5 ml-5"}>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.2-content-2.1")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.2-content-2.2")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.2-content-2.3")}
                                </li>
                                <li>
                                    {getTranslation(lang, "nosespine-correction-section-1.2-content-2.4")}
                                </li>
                            </ul>
                            <p className="">
                                {getTranslation(lang, "nosespine-correction-section-1.2-content-3")}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-3xl lg:text-4xl font-bold hyphens-auto">
                        {getTranslation(lang, "nosespine-correction-section-2-title")}
                    </h3>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-1")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-1")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-2")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-2")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-3")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-3")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-4")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-4")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-5")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-5")}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl lg:text-2xl">
                            {getTranslation(lang, "nosespine-correction-section-2-question-6")}
                        </h4>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "nosespine-correction-section-2-answer-6")}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}