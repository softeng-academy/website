/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the site navigation: one entry per top-level page, in the very order the
    site header lists them. Each entry doubles as the metadata record of its
    page route, so route path, nav label, browser title, and meta description
    are kept in a single place. The navigation exists once per language.  */

import { localPath, type Lang, type L10n } from "./i18n.ts"

/*  a page entry, carrying the metadata of its page route  */
export interface NavItem {
    path:        string  /*  route path of the page (with trailing slash)  */
    label:       string  /*  label shown in the site header navigation     */
    title:       string  /*  browser title of the page                     */
    description: string  /*  meta description of the page                  */
}

/*  a bare link entry, carrying no page metadata of its own: either the home
    page (which uses the metadata of the site), a section of a page, addressed
    by the fragment of its route path ("/foo/bar/#quux"), or an external
    target ("https://...")  */
export interface NavSection {
    path:  string  /*  route path of the section, or external URL  */
    label: string  /*  label shown in the site header navigation   */
}

/*  a group of entries, shown in the site header as a single label opening a
    pull-down menu with its members. The label is either a page (or external
    target) of its own or, with `page` left out, a bare entry which cannot be
    selected at all.  */
export interface NavGroup {
    label: string                    /*  label shown in the site header navigation  */
    page?: NavItem | NavSection      /*  the target of the label itself, if any     */
    items: (NavItem | NavSection)[]  /*  the entries of the pull-down menu          */
}

/*  a header navigation entry is either a plain page or a group of entries  */
export type NavEntry = NavItem | NavGroup

/*  the navigation of one language  */
export interface Nav {
    home:    NavGroup    /*  the home entry, shown as the leading SEA logo     */
    items:   NavEntry[]  /*  the main entries, shown after the home entry      */
    academy: NavGroup    /*  the academy entry, shown after the main entries   */
    legal:   NavItem[]   /*  the legal entries, shown in the site footer only  */
    pages:   NavItem[]   /*  all page entries, flattened into a single list    */
}

/*  distinguish a group entry from a plain page entry  */
export const isNavGroup = (entry: NavEntry): entry is NavGroup =>
    "items" in entry

/*  distinguish a page entry from a bare section entry  */
export const isNavPage = (entry: NavItem | NavSection): entry is NavItem =>
    "title" in entry

/*  build the navigation of a language, out of the page keys  */
const build = (lang: Lang): Nav => {
    const t = (de: string, en: string) => lang === "de" ? de : en
    const p = (path: string) => localPath(lang, path)

    const home: NavGroup = {
        label:       t("Start", "Home"),
        page:        { path: p("/"), label: t("Start", "Home") },
        items: [
            { path: p("/#overview"),  label: t("Überblick", "Overview") },
            { path: p("/#portfolio"), label: "Portfolio"                },
            { path: p("/#voices"),    label: t("Stimmen",   "Voices")   }
        ]
    }

    const items: NavEntry[] = [
        { label:       t("Lehre", "Teaching"),
          page:        { path:        p("/lehre/"),
                         label:       t("Lehre", "Teaching"),
                         title:       t("Unsere Lehre", "Our Teaching"),
                         description: t(
                             "Die Grundsätze der Software Engineering Academy zu Software Engineering und " +
                             "Software Architecture, mit Begründungen und Beispielen, sowie die Vitruv " +
                             "Architecture Tenets.",
                             "The tenets of the Software Engineering Academy on Software Engineering and " +
                             "Software Architecture, with rationales and examples, plus the Vitruv " +
                             "Architecture Tenets.") },
          items: [
              { path: p("/lehre/#software-engineering"),  label: "Software Engineering"       },
              { path: p("/lehre/#software-architecture"), label: "Software Architecture"      },
              { path: p("/lehre/#vitruv"),                label: "Vitruv Architecture Tenets" }
          ] },
        { label:       t("Didaktik", "Didactics"),
          page:        { path:        p("/didaktik/"),
                         label:       t("Didaktik", "Didactics"),
                         title:       t("Multimediale Didaktik", "Multimedia Didactics"),
                         description: t(
                             "Das mit dem Balzert-Preis 2023 ausgezeichnete Konzept für Online-Vorlesungen " +
                             "im Software Engineering: Herausforderungen, zentrale These, 12 Bausteine " +
                             "und Materialien.",
                             "The concept for online lectures in Software Engineering, awarded the " +
                             "Balzert Prize 2023: challenges, central thesis, 12 building blocks, " +
                             "and materials.") },
          items: [
              { path: p("/didaktik/#challenges"), label: t("Herausforderungen", "Challenges")         },
              { path: p("/didaktik/#thesis"),     label: t("Zentrale These",    "Central Thesis")     },
              { path: p("/didaktik/#blocks"),     label: t("12 Bausteine",      "12 Building Blocks") },
              { path: p("/didaktik/#studio"),     label: "Studio"                                     },
              { path: p("/didaktik/#award"),      label: t("Balzert-Preis",     "Balzert Prize")      },
              { path: p("/didaktik/#material"),   label: t("Materialien",       "Materials")          }
          ] },
        { label:       t("Vorlesung", "Lecture"),
          page:        { path:        p("/vorlesung/"),
                         label:       t("Vorlesung", "Lecture"),
                         title:       t("Vorlesung SEIP", "Lecture SEIP"),
                         description: t(
                             "Software Engineering in Industrial Practice (SEIP, IN2235) an der " +
                             "Technischen Universität München: Aufbau, Teilnahme, Stimmen und Bewertungen " +
                             "der Studierenden.",
                             "Software Engineering in Industrial Practice (SEIP, IN2235) at the " +
                             "Technical University of Munich: structure, participation, voices, and " +
                             "ratings of the students.") },
          items: [
              { path: p("/vorlesung/#lecture"),       label: t("Überblick", "Overview")      },
              { path: p("/vorlesung/#participation"), label: t("Teilnahme", "Participation") },
              { path: p("/vorlesung/#voices"),        label: t("Stimmen",   "Voices")        },
              { path: p("/vorlesung/#ratings"),       label: t("Bewertung", "Ratings")       }
          ] },
        { label:       t("Methodik", "Methodology"),
          page:        { path:        p("/methodik/"),
                         label:       t("Methodik", "Methodology"),
                         title:       t("Unsere Methodik", "Our Methodology"),
                         description: t(
                             "Die methodischen Fundamente der Software Engineering Academy: TRUE Manifesto, " +
                             "Engineering Fundamentals (EF), Architecture Fundamentals (AF), " +
                             "Standard Versioning, Multimediale Didaktik und HUICA.",
                             "The methodological foundations of the Software Engineering Academy: TRUE Manifesto, " +
                             "Engineering Fundamentals (EF), Architecture Fundamentals (AF), " +
                             "Standard Versioning, Multimedia Didactics, and HUICA.") },
          items: [
              { path: p("/methodik/#true"),      label: "TRUE Manifesto"                                   },
              { path: p("/methodik/#ef"),        label: "Engineering Fundamentals"                         },
              { path: p("/methodik/#af"),        label: "Architecture Fundamentals"                        },
              { path: p("/methodik/#stdver"),    label: "Standard Versioning"                              },
              { path: p("/methodik/#didactics"), label: t("Multimediale Didaktik", "Multimedia Didactics") },
              { path: p("/methodik/#huica"),     label: "HUICA Dissertation"                               }
          ] },
        { label:       t("Technologie", "Technology"),
          page:        { path:        p("/technologie/"),
                         label:       t("Technologie", "Technology"),
                         title:       t("Unsere Technologie", "Our Technology"),
                         description: t(
                             "Open-Source-Technologie für das Software Engineering, unterstützt von der " +
                             "Software Engineering Academy: ASE, SpecBook, SketchBook, SML, claudeX, HUDS, Gradia, " +
                             "MQTT+ und Traits-TS.",
                             "Open Source technology for Software Engineering, supported by the " +
                             "Software Engineering Academy: ASE, SpecBook, SketchBook, SML, claudeX, HUDS, Gradia, " +
                             "MQTT+, and Traits-TS.") },
          items: [
              { path: p("/technologie/#ase"),        label: "ASE"        },
              { path: p("/technologie/#specbook"),   label: "SpecBook"   },
              { path: p("/technologie/#sketchbook"), label: "SketchBook" },
              { path: p("/technologie/#sml"),        label: "SML"        },
              { path: p("/technologie/#claudex"),    label: "claudeX"    },
              { path: p("/technologie/#huds"),       label: "HUDS"       },
              { path: p("/technologie/#gradia"),     label: "Gradia"     },
              { path: p("/technologie/#mqtt-plus"),  label: "MQTT+"      },
              { path: p("/technologie/#traits-ts"),  label: "Traits-TS"  }
          ] }
    ]

    const academy: NavGroup = {
        label:       t("Akademie", "Academy"),
        page:        { path:        p("/akademie/"),
                       label:       t("Akademie", "Academy"),
                       title:       t("Die Akademie", "The Academy"),
                       description: t(
                           "Motivation, Auftrag, Historie, Personen und Kontakt der gemeinnützigen " +
                           "SEA Software Engineering Academy gGmbH.",
                           "Motivation, mission, history, people, and contact of the non-profit " +
                           "SEA Software Engineering Academy gGmbH.") },
        items: [
            { path: p("/akademie/#motivation"), label: "Motivation"                                      },
            { path: p("/akademie/#academy"),    label: t("Auftrag",             "Mission")               },
            { path: p("/akademie/#history"),    label: t("Historie & Personen", "History & People")      },
            { path: p("/akademie/#partners"),   label: t("Förderer & Partner",  "Supporters & Partners") },
            { path: p("/akademie/#contact"),    label: t("Kontakt",             "Contact")               }
        ]
    }

    const legal: NavItem[] = [
        { path:        p("/impressum/"),
          label:       t("Impressum", "Imprint"),
          title:       t("Impressum", "Imprint"),
          description: t(
              "Impressum der SEA Software Engineering Academy gGmbH.",
              "Imprint of the SEA Software Engineering Academy gGmbH.") },
        { path:        p("/datenschutz/"),
          label:       t("Datenschutz", "Privacy"),
          title:       t("Datenschutzerklärung", "Privacy Policy"),
          description: t(
              "Datenschutzerklärung der SEA Software Engineering Academy gGmbH.",
              "Privacy policy of the SEA Software Engineering Academy gGmbH.") }
    ]

    /*  all page entries, with the grouped ones flattened into the top-level
        list and the bare link entries of the pull-down menus left out  */
    const pages: NavItem[] = [
        ...[ home, ...items, academy ]
            .flatMap((entry) => isNavGroup(entry) ? [ entry.page, ...entry.items ] : [ entry ])
            .filter((entry) => entry !== undefined && isNavPage(entry)),
        ...legal
    ]

    return { home, items, academy, legal, pages }
}

/*  the navigation of each language  */
export const nav: L10n<Nav> = { de: build("de"), en: build("en") }

/*  look up a navigation entry of a language by its page key  */
export const navItem = (lang: Lang, path: string): NavItem => {
    const route = localPath(lang, path)
    const item  = nav[lang].pages.find((entry) => entry.path === route)
    if (item === undefined)
        throw new Error(`no navigation entry for route path "${path}"`)
    return item
}

