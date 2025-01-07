import dictionary from '../dictionary.json';

type Dictionary = {
    [location: string]: {
        [locale: string]: string;
    };
};

const typedDictionary: Dictionary = dictionary;

export function getTranslation(locale: string, location: string): string {
    return typedDictionary[location][locale];
}