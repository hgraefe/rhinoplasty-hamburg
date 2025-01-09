'use client'

import {getDictionaryNumber, getTranslation} from "@/app/util";
import CountUp from "react-countup";

export default function BlueBannerCounter({lang}: { lang: string }) {
    return (
        <div className={"xl:w-[25%]"}>
            <div className={"xl:space-y-2"}>
                <h3 className={"font-bold text-[6rem] leading-[6rem]"}>
                    <CountUp end={getDictionaryNumber(lang, "blue-banner-operative-experience-value")} duration={3.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}/>
                </h3>
                <h4 className={"font-bold text-2xl"}>{getTranslation(lang, "blue-banner-operative-experience-title")}</h4>
            </div>
            <div className={"xl:space-y-2"}>
                <h3 className={"font-bold text-[6rem] leading-[6rem]"}>
                    <CountUp end={getDictionaryNumber(lang, "blue-banner-successful-operations-value")} duration={3.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}/>
                </h3>
                <h4 className={"font-bold text-2xl"}>{getTranslation(lang, "blue-banner-successful-operations-title")}</h4>
            </div>
        </div>
    )
}