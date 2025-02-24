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
        <div className={"md:flex md:w-[80%] md:justify-between lg:flex-col lg:justify-start lg:w-[35%]"}>
            <div className={"lg:space-y-2"}>
                <h3 className={"font-bold text-5xl xl:text-[5rem] xl:leading-[5rem] flex justify-between xl:pr-28"}>
                    <CountUp end={calculateFullYearsSince(8, 2008)} duration={2.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}/>
                </h3>
                <h4 className={"font-bold text-xl xl:text-2xl"}>{getTranslation(lang, "blue-banner-operative-experience-title")}</h4>
            </div>
            <div className={"lg:space-y-2"}>
                <h3 className={"font-bold text-5xl leading-[4rem] md:leading-none lg:leading-[4rem] xl:text-[5rem] xl:leading-[5rem]"}>
                    <CountUp end={getDictionaryNumber(lang, "blue-banner-successful-operations-value")} duration={2.5}
                             useEasing={true} enableScrollSpy={true} scrollSpyDelay={200} scrollSpyOnce={true}
                             suffix={"+"}/>
                </h3>
                <h4 className={"font-bold text-xl xl:text-2xl"}>{getTranslation(lang, "blue-banner-successful-operations-title")}</h4>
            </div>
        </div>
    )
}