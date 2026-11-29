import {getTranslation} from "@/app/util";

export default function Process({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h1 className={"text-4xl lg:text-5xl font-bold"}>{getTranslation(lang, "process-title")}</h1>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <div className={"space-y-6 lg:space-y-10 w-full"}>
                        <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                            {getTranslation(lang, "process-section-1-title-1")}
                        </h3>
                        <p className="">
                            {getTranslation(lang, "process-section-1-content-1")}
                        </p>
                    </div>
                    <div
                        className={"space-y-6 lg:space-y-10 w-full"}>
                        <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                            {getTranslation(lang, "process-section-1-title-2")}
                        </h3>
                        <ul className={"list-disc pl-5 ml-5"}>
                            <li>
                                {getTranslation(lang, "process-section-1-content-2.1")}
                            </li>
                            <li>
                                {getTranslation(lang, "process-section-1-content-2.2")}
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-2-title")}
                    </h3>
                    <div className={"flex flex-col space-y-12 md:space-y-0 md:space-x-6 md:flex-row lg:space-x-12"}>
                        <div className={"md:w-1/2 flex flex-col space-y-2 lg:space-y-6"}>
                            <h4 className="text-xl lg:text-2xl">
                                {getTranslation(lang, "process-section-2-title-1")}
                            </h4>
                            <ul className={"list-disc pl-5 ml-5 text-sm hyphens-auto lg:text-base xl:text-lg"}>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-1.1")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-1.2")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-1.3")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-1.4")}
                                </li>
                            </ul>
                        </div>
                        <div className={"md:w-1/2 flex flex-col space-y-2 lg:space-y-6"}>
                            <h4 className="text-xl lg:text-2xl">
                                {getTranslation(lang, "process-section-2-title-2")}
                            </h4>
                            <ul className={"list-disc pl-5 ml-5 text-sm hyphens-auto lg:text-base xl:text-lg"}>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-2.2")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-2.3")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-2.4")}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>
                    <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-3-title")}
                    </h3>
                    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <li>
                            {getTranslation(lang, "process-section-3-content-1")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-3-content-2")}
                            <ul className={"list-[circle] pl-5 ml-5"}>
                                <li>
                                    {getTranslation(lang, "process-section-3-content-2.1")}
                                </li>
                                <li>
                                    {getTranslation(lang, "process-section-3-content-2.2")}
                                </li>
                            </ul>
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-3-content-3")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-3-content-4")}
                        </li>
                    </ul>
                </div>
                <div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>
                    <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-4-title")}
                    </h3>
                    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <li>
                            {getTranslation(lang, "process-section-4-content-1")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-4-content-2")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-4-content-3")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-4-content-4")}
                        </li>
                    </ul>
                </div>
                <div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>
                    <h3 className="text-[clamp(1.375rem,6.8vw,1.875rem)] lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-5-title")}
                    </h3>
                    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <li>
                            {getTranslation(lang, "process-section-5-content-1")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-5-content-3")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-5-content-4")}
                        </li>
                    </ul>
                </div>
            </div>
        </main>
    )
}