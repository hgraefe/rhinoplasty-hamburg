import {getTranslation} from "@/app/util";

export default function Process({lang}: { lang: string }) {
    return (
        <main
            className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h3 className={"text-4xl lg:text-5xl font-bold"}>{getTranslation(lang, "process-title")}</h3>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <div className={"space-y-6 lg:space-y-10 w-full"}>
                        <h3 className="text-3xl lg:text-4xl font-bold">
                            {getTranslation(lang, "process-section-1-title-1")}
                        </h3>
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "process-section-1-content-1")}
                        </p>
                    </div>
                    <div
                        className={"space-y-6 lg:space-y-10 w-full text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <h3 className="text-3xl lg:text-4xl font-bold">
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
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-2-title")}
                    </h3>
                    <div className={"flex"}>
                        <div className={"w-1/2"}>
                            <h4 className="text-xl lg:text-2xl">
                                {getTranslation(lang, "process-section-2-title-1")}
                            </h4>
                            <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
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
                        <div className={"w-1/2"}>
                            <h4 className="text-xl lg:text-2xl">
                                {getTranslation(lang, "process-section-2-title-2")}
                            </h4>
                            <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                                <li>
                                    {getTranslation(lang, "process-section-2-content-2.2")}
                                </li>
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
                    <h3 className="text-3xl lg:text-4xl font-bold">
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
                    <h3 className="text-3xl lg:text-4xl font-bold">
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
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "process-section-5-title")}
                    </h3>
                    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>
                        <li>
                            {getTranslation(lang, "process-section-5-content-1")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-5-content-2")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-5-content-3")}
                        </li>
                        <li>
                            {getTranslation(lang, "process-section-5-content-4")}
                        </li>
                    </ul>
                </div>
                {/*<div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">*/}
                {/*    <div className={"space-x-6 lg:space-x-10 w-full flex"}>*/}
                {/*        <h3 className="text-3xl lg:text-4xl font-bold w-1/2">*/}
                {/*            {getTranslation(lang, "process-section-1-title-1")}*/}
                {/*        </h3>*/}
                {/*        <h3 className="text-3xl lg:text-4xl font-bold w-1/2">*/}
                {/*            {getTranslation(lang, "process-section-1-title-2")}*/}
                {/*        </h3>*/}
                {/*    </div>*/}
                {/*    <div*/}
                {/*        className={"space-x-6 lg:space-x-10 w-full flex text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*        <p className="w-1/2">*/}
                {/*            {getTranslation(lang, "process-section-1-content-1")}*/}
                {/*        </p>*/}
                {/*        <ul className={"list-disc pl-5 ml-5 w-1/2"}>*/}
                {/*            <li>*/}
                {/*                {getTranslation(lang, "process-section-1-content-2.1")}*/}
                {/*            </li>*/}
                {/*            <li>*/}
                {/*                {getTranslation(lang, "process-section-1-content-2.2")}*/}
                {/*            </li>*/}
                {/*        </ul>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {/*<div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">*/}
                {/*    <h3 className="text-3xl lg:text-4xl font-bold">*/}
                {/*        {getTranslation(lang, "process-section-2-title")}*/}
                {/*    </h3>*/}
                {/*    <div className={"flex"}>*/}
                {/*        <div className={"w-1/2"}>*/}
                {/*            <h4 className="text-xl lg:text-2xl">*/}
                {/*                {getTranslation(lang, "process-section-2-title-1")}*/}
                {/*            </h4>*/}
                {/*            <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-1.1")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-1.2")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-1.3")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-1.4")}*/}
                {/*                </li>*/}
                {/*            </ul>*/}
                {/*        </div>*/}
                {/*        <div className={"w-1/2"}>*/}
                {/*            <h4 className="text-xl lg:text-2xl">*/}
                {/*                {getTranslation(lang, "process-section-2-title-2")}*/}
                {/*            </h4>*/}
                {/*            <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-2.2")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-2.2")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-2.3")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-2-content-2.4")}*/}
                {/*                </li>*/}
                {/*            </ul>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {/*<div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>*/}
                {/*    <h3 className="text-3xl lg:text-4xl font-bold">*/}
                {/*        {getTranslation(lang, "process-section-3-title")}*/}
                {/*    </h3>*/}
                {/*    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-3-content-1")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-3-content-2")}*/}
                {/*            <ul className={"list-[circle] pl-5 ml-5"}>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-3-content-2.1")}*/}
                {/*                </li>*/}
                {/*                <li>*/}
                {/*                    {getTranslation(lang, "process-section-3-content-2.2")}*/}
                {/*                </li>*/}
                {/*            </ul>*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-3-content-3")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-3-content-4")}*/}
                {/*        </li>*/}
                {/*    </ul>*/}
                {/*</div>*/}
                {/*<div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>*/}
                {/*    <h3 className="text-3xl lg:text-4xl font-bold">*/}
                {/*        {getTranslation(lang, "process-section-4-title")}*/}
                {/*    </h3>*/}
                {/*    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-4-content-1")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-4-content-2")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-4-content-3")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-4-content-4")}*/}
                {/*        </li>*/}
                {/*    </ul>*/}
                {/*</div>*/}
                {/*<div className={"w-full lg:w-[90%] space-y-2 lg:space-y-6"}>*/}
                {/*    <h3 className="text-3xl lg:text-4xl font-bold">*/}
                {/*        {getTranslation(lang, "process-section-5-title")}*/}
                {/*    </h3>*/}
                {/*    <ul className={"list-disc pl-5 ml-5 text-sm text-justify hyphens-auto lg:text-base xl:text-lg"}>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-5-content-1")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-5-content-2")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-5-content-3")}*/}
                {/*        </li>*/}
                {/*        <li>*/}
                {/*            {getTranslation(lang, "process-section-5-content-4")}*/}
                {/*        </li>*/}
                {/*    </ul>*/}
                {/*</div>*/}
            </div>
        </main>
    )
}