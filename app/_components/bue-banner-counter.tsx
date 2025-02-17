'use client'

import {getDictionaryNumber, getTranslation} from "@/app/util";
import CountUp from "react-countup";

export default function BlueBannerCounter({lang}: { lang: string }) {
    function calculateFullYearsSince(month: number, year: number): number {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth() + 1;

        let fullYears = currentYear - year;

        if (currentMonth < month) {
            fullYears--;
        }

        return fullYears;
    }

    return (
        <div className={"xl:w-[35%]"}>
            <div className={"xl:space-y-2"}>
                <h3 className={"font-bold xl:text-[6rem] xl:leading-[6rem] flex justify-between xl:pr-28"}>
                    <CountUp end={calculateFullYearsSince(8, 2008)} duration={3.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}/>
                    <span className={"xl:text-[4rem] xl:leading-[6rem]"}>Jahre</span>
                </h3>
                <h4 className={"font-bold xl:text-2xl"}>{getTranslation(lang, "blue-banner-operative-experience-title")}</h4>
            </div>
            <div className={"xl:space-y-2"}>
                <h3 className={"font-bold xl:text-[6rem] xl:leading-[6rem]"}>
                    <CountUp end={getDictionaryNumber(lang, "blue-banner-successful-operations-value")} duration={3.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}
                             prefix={"+"}/>
                </h3>
                <h4 className={"font-bold xl:text-2xl"}>{getTranslation(lang, "blue-banner-successful-operations-title")}</h4>
            </div>
        </div>
    )
}