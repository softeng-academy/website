/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the two languages of the site: German is served below "/de/" and English
    below "/en/", each under route paths of its own. The German route paths,
    without their "/de" prefix, double as the canonical page keys.  */

export const langs = [ "de", "en" ] as const
export type Lang   = typeof langs[number]

/*  a value given once per language  */
export type L10n<T = string> = Record<Lang, T>

/*  the name of each language, in the language itself  */
export const langNames: L10n = { de: "Deutsch", en: "English" }

/*  the route path of each page key in each language  */
const routes: Record<string, L10n> = {
    "/":             { de: "/de/",             en: "/en/"             },
    "/lehre/":       { de: "/de/lehre/",       en: "/en/teaching/"    },
    "/methodik/":    { de: "/de/methodik/",    en: "/en/methodology/" },
    "/didaktik/":    { de: "/de/didaktik/",    en: "/en/didactics/"   },
    "/vorlesung/":   { de: "/de/vorlesung/",   en: "/en/lecture/"     },
    "/technologie/": { de: "/de/technologie/", en: "/en/technology/"  },
    "/akademie/":    { de: "/de/akademie/",    en: "/en/academy/"     },
    "/impressum/":   { de: "/de/impressum/",   en: "/en/imprint/"     },
    "/datenschutz/": { de: "/de/datenschutz/", en: "/en/privacy/"     }
}

/*  translate a page key, with its optional fragment, into the route path of
    the given language  */
export const localPath = (lang: Lang, path: string): string => {
    const [ page ] = path.split("#", 1)
    const route    = routes[page]
    if (route === undefined)
        throw new Error(`no route for page key "${page}"`)
    return route[lang] + path.slice(page.length)
}

/*  the route path of a page in each language, given its path in any of them  */
export const localPaths = (path: string): L10n => {
    const page  = path.replace(/\/*$/, "/")
    const route = Object.values(routes).find((entry) => entry.de === page || entry.en === page)
    if (route === undefined)
        throw new Error(`no route for route path "${page}"`)
    return route
}

/*  the language context of the page currently rendered: its language, a
    picker of the text in that language, and a translator of page keys into
    the route paths of that language  */
export const useLang = (astro: { currentLocale?: string }) => {
    const lang: Lang = astro.currentLocale === "en" ? "en" : "de"
    return {
        lang,
        t:    <T>(de: T, en: T): T => lang === "de" ? de : en,
        href: (path: string): string => localPath(lang, path)
    }
}

