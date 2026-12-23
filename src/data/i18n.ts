/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the two languages of the site: German is the default one, served from
    the root, and English is served below "/en/" under route paths of its
    own. The German route paths double as the canonical page keys.  */

export const langs = [ "de", "en" ] as const
export type Lang   = typeof langs[number]

/*  a value given once per language  */
export type L10n<T = string> = Record<Lang, T>

/*  the name of each language, in the language itself  */
export const langNames: L10n = { de: "Deutsch", en: "English" }

/*  the English route path of each German one  */
const routes: Record<string, string> = {
    "/":             "/en/",
    "/lehre/":       "/en/teaching/",
    "/methodik/":    "/en/methodology/",
    "/didaktik/":    "/en/didactics/",
    "/vorlesung/":   "/en/lecture/",
    "/technologie/": "/en/technology/",
    "/akademie/":    "/en/academy/",
    "/impressum/":   "/en/imprint/",
    "/datenschutz/": "/en/privacy/"
}

/*  translate a German route path, with its optional fragment, into the
    route path of the given language  */
export const localPath = (lang: Lang, path: string): string => {
    if (lang === "de")
        return path
    const [ page ] = path.split("#", 1)
    const route    = routes[page]
    if (route === undefined)
        throw new Error(`no English route for route path "${page}"`)
    return route + path.slice(page.length)
}

/*  the route path of a page in each language, given its path in any of them  */
export const localPaths = (path: string): L10n => {
    const page = path.replace(/\/*$/, "/")
    const de   = routes[page] !== undefined ? page : Object.keys(routes).find((key) => routes[key] === page)
    if (de === undefined)
        throw new Error(`no route for route path "${page}"`)
    return { de, en: routes[de] }
}

/*  the language context of the page currently rendered: its language, a
    picker of the text in that language, and a translator of German route
    paths into the ones of that language  */
export const useLang = (astro: { currentLocale?: string }) => {
    const lang: Lang = astro.currentLocale === "en" ? "en" : "de"
    return {
        lang,
        t:    <T>(de: T, en: T): T => lang === "de" ? de : en,
        href: (path: string): string => localPath(lang, path)
    }
}

