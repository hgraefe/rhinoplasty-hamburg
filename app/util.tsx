import dictionary from '../dictionary.json';
import {Fragment} from "react";

type Dictionary = {
    [location: string]: {
        [locale: string]: string;
    };
};

const typedDictionary: Dictionary = dictionary;

function lookup(locale: string, location: string): string {
    const entry = typedDictionary[location];
    const value = entry?.[locale] ?? entry?.["de"];
    if (value === undefined) {
        console.warn(`Missing translation: "${location}" (${locale})`);
        return location;
    }
    return value;
}

/** Übersetzung als reiner Text (ohne Zeilenumbruch-Elemente). */
export function getText(locale: string, location: string): string {
    return lookup(locale, location);
}

export function getTranslation(locale: string, location: string) {
    const text = lookup(locale, location).split('\n');
    return (
        <>
            {text.map((line, index) => (
                <Fragment key={index}>
                    {line}
                    {index < text.length - 1 && <br/>}
                </Fragment>
            ))}
        </>
    )
}

export function getDictionaryNumber(locale: string, location: string) {
    return parseInt(lookup(locale, location)) || 0;
}

export function ArrowSmall({className}: { className?: string }) {
    return (
        <svg width="33" height="16" viewBox="0 0 33 16" fill="none" xmlns="http://www.w3.org/2000/svg"
             className={className}>
            <path id="Arrow 1"
                  d="M32.7071 8.70711C33.0976 8.31658 33.0976 7.68342 32.7071 7.29289L26.3431 0.928932C25.9526 0.538408 25.3195 0.538408 24.9289 0.928932C24.5384 1.31946 24.5384 1.95262 24.9289 2.34315L30.5858 8L24.9289 13.6569C24.5384 14.0474 24.5384 14.6805 24.9289 15.0711C25.3195 15.4616 25.9526 15.4616 26.3431 15.0711L32.7071 8.70711ZM0 9H32V7H0V9Z"
                  className="fill-current"/>
        </svg>
    )
}