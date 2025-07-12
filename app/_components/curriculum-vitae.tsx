import {getTranslation} from "@/app/util";
import Image from "next/image";

export default function CurriculumVitae({lang}: { lang: string }) {
    return (
        <main className={"grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
            <div className={"col-span-12 flex flex-col space-y-12 items-center py-default"}>
                <div className={"space-y-2 lg:w-[90%] lg:space-y-6"}>
                    <h3 className={"text-4xl lg:text-5xl font-bold"}>Curriculum Vitae</h3>
                    {/*<p className={"text-sm text-justify lg:text-base lg:columns-2 xl:text-lg"}>{getTranslation(lang, "white-banner-text")}</p>*/}
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "curriculum-vitae-section-1-title")}
                    </h3>
                    <div>
                        <Image
                            className={"float-right ml-4 mb-2 md:ml-6 lg:ml-10 w-[150px] md:w-52 lg:w-80 h-auto rounded"}
                            src="/assets/logo-small.png"
                            alt="img"
                            width={150}
                            height={124}
                        />
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "curriculum-vitae-section-1-content")}
                        </p>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "curriculum-vitae-section-2-title")}
                    </h3>
                    <div>
                        {/*<Image*/}
                        {/*    className={"float-right ml-4 mb-2 md:ml-6 lg:ml-10 w-[150px] md:w-52 lg:w-80 h-auto rounded"}*/}
                        {/*    src="/assets/logo-small.png"*/}
                        {/*    alt="img"*/}
                        {/*    width={150}*/}
                        {/*    height={124}*/}
                        {/*/>*/}
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg lg:columns-2 lg:gap-12">
                            {getTranslation(lang, "curriculum-vitae-section-2-content")}
                        </p>
                    </div>
                </div>
                <div className="w-full lg:w-[90%] space-y-2 lg:space-y-6">
                    <h3 className="text-3xl lg:text-4xl font-bold">
                        {getTranslation(lang, "curriculum-vitae-section-3-title")}
                    </h3>
                    <div>
                        {/*<Image*/}
                        {/*    className={"float-right ml-4 mb-2 md:ml-6 lg:ml-10 w-[150px] md:w-52 lg:w-80 h-auto rounded"}*/}
                        {/*    src="/assets/logo-small.png"*/}
                        {/*    alt="img"*/}
                        {/*    width={150}*/}
                        {/*    height={124}*/}
                        {/*/>*/}
                        <p className="text-sm text-justify hyphens-auto lg:text-base xl:text-lg">
                            {getTranslation(lang, "curriculum-vitae-section-3-content")}
                        </p>
                    </div>
                    <div className={"flex justify-center"}>
                        <ol className={"flex flex-col space-y-2"}>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2011</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-1")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2012</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-2")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2016</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-3")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2017</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-4")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2018</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-5")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2019</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-6")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2022</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-7")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2022</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-8")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2024</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-9")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2024</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-10")}
                            </li>
                            <li className={""}>
                                <span
                                    className={"text-xl lg:text-2xl font-bold"}>2025</span> - {getTranslation(lang, "curriculum-vitae-section-3-bullet-11")}
                            </li>
                        </ol>
                    </div>
                </div>
            </div>
        </main>
    )
}