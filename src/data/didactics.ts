/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the Multimedia Didactics: the major education challenges, the central
    education thesis, the 12 building blocks, and the approach evaluation.  */

import type { AstroComponent } from "@lucide/astro"
import Puzzle                  from "@lucide/astro/icons/puzzle"
import Zap                     from "@lucide/astro/icons/zap"
import Laptop                  from "@lucide/astro/icons/laptop"
import Shapes                  from "@lucide/astro/icons/shapes"
import type { L10n }           from "./i18n.ts"

/*  the major education challenges  */
export interface Challenge {
    icon:  AstroComponent  /*  Lucide icon rendered as prefix of the title  */
    title: string          /*  the challenge in a nutshell                  */
    body:  string          /*  what makes up the challenge                  */
}
export const challenges: L10n<Challenge[]> = {
    de: [
        { icon:  Puzzle,
          title: "Ein unsexy und komplexes Thema",
          body:  "Nicht-agiles Vorausdenken, 20 Disziplinen des Software Engineering und vieles mehr." },
        { icon:  Zap,
          title: "Eine niedrige Aufmerksamkeitsschwelle",
          body:  "Gesellschaftliche Beschleunigung, Informationsflut und eine hohe Erwartung an Eingängigkeit." },
        { icon:  Laptop,
          title: "Arbeiten nach der Pandemie",
          body:  "Online zuerst, aus dem Home-Office und mit weniger Reisen, also nachhaltiger." },
        { icon:  Shapes,
          title: "Verschiedene Lehrkontexte",
          body:  "Universitäre Vorlesungen und industrielle Schulungen in unterschiedlicher Dauer und Aufmachung." }
    ],
    en: [
        { icon:  Puzzle,
          title: "An Unsexy and Complex Topic",
          body:  "Non-agile upfront thinking, 20 disciplines of Software Engineering, and a lot more." },
        { icon:  Zap,
          title: "A Low Attention Threshold",
          body:  "Social acceleration, information overflow, and a strong expectation of catchiness." },
        { icon:  Laptop,
          title: "Working After the Pandemic",
          body:  "Online first, from the home office, and with less traveling, hence more sustainable." },
        { icon:  Shapes,
          title: "Different Education Contexts",
          body:  "University lectures and industry trainings of different durations and brandings." }
    ]
}

/*  the composition of a lecture according to the central education thesis  */
export interface ThesisPart {
    share: number  /*  share of the lecture in percent  */
    label: string  /*  the ingredient of the lecture    */
    tile:  string  /*  the tile utility of the part     */
}
export const thesisParts: L10n<ThesisPart[]> = {
    de: [
        { share: 40, label: "Wissen",                     tile: "sea-tile-dark"  },
        { share: 30, label: "Beeindruckende Performance", tile: "sea-tile-base"  },
        { share: 5,  label: "Beeindruckende Details",     tile: "sea-tile-light" },
        { share: 20, label: "Einbindende Interaktionen",  tile: "sea-tile-base"  },
        { share: 5,  label: "Einbindende Abstimmung",     tile: "sea-tile-light" }
    ],
    en: [
        { share: 40, label: "Knowledge",                  tile: "sea-tile-dark"  },
        { share: 30, label: "Impressive Performance",     tile: "sea-tile-base"  },
        { share: 5,  label: "Impressive Details",         tile: "sea-tile-light" },
        { share: 20, label: "Involving Interactions",     tile: "sea-tile-base"  },
        { share: 5,  label: "Involving Vote",             tile: "sea-tile-light" }
    ]
}

/*  the derivation of the central education thesis  */
export const thesisSteps: L10n<{ whole: string, parts: string }[]> = {
    de: [
        { whole: "Vorlesung",   parts: "60\u00A0% Emotionen + 40\u00A0% Wissen"       },
        { whole: "Emotionen",   parts: "60\u00A0% Eindruck + 40\u00A0% Einbindung"    },
        { whole: "Eindruck",    parts: "80\u00A0% Performance + 20\u00A0% Details"    },
        { whole: "Einbindung",  parts: "80\u00A0% Interaktion + 20\u00A0% Abstimmung" }
    ],
    en: [
        { whole: "Lecture",     parts: "60% Emotions + 40% Knowledge"       },
        { whole: "Emotions",    parts: "60% Impression + 40% Involvement"   },
        { whole: "Impression",  parts: "80% Performance + 20% Details"      },
        { whole: "Involvement", parts: "80% Interaction + 20% Vote"         }
    ]
}

/*  the 12 building blocks, column by column, with their icons below
    "public/assets/icons/". Their labels are English in both languages.  */
export interface BlockColumn {
    tile:  string                             /*  the tile utility of the column  */
    items: { icon: string, label: string }[]  /*  the blocks of the column        */
}
export const blocks: BlockColumn[] = [
    { tile: "sea-tile-dark", items: [
        { icon: "paradigm",   label: "What-Why-Where Paradigm" },
        { icon: "practice",   label: "Practice Back-Pressure" },
        { icon: "diagram",    label: "Diagram-Driven Education" },
        { icon: "generative", label: "Generative Lecture Content" }
    ] },
    { tile: "sea-tile-base", items: [
        { icon: "online",     label: "Online-First Approach" },
        { icon: "studio",     label: "Blended Studio Reality" },
        { icon: "zoom",       label: "Content Zooming and Annotation" },
        { icon: "questions",  label: "Live Questions and Answers" }
    ] },
    { tile: "sea-tile-light", items: [
        { icon: "quiz",       label: "Gamification Quizzes" },
        { icon: "feedback",   label: "Live Attendee Feedback" },
        { icon: "effects",    label: "Special Effects" },
        { icon: "backstage",  label: "Backstage Pass" }
    ] }
]

/*  the evaluation of the approach: what speaks for it, and what it demands
    from the lecturer (each with its mitigation)  */
export const pros: L10n<string[]> = {
    de: [
        "Der Dozent kann die Herausforderungen heutiger Erwachsenenbildung wirklich lösen.",
        "Der Dozent bekommt regelmäßig sehr positive Bewertungen von den Studierenden."
    ],
    en: [
        "The lecturer can really solve the challenges of today's adult education.",
        "The lecturer regularly gets very positive ratings from the students."
    ]
}
export const cons: L10n<{ demand: string, but: string }[]> = {
    de: [
        { demand: "Der Dozent braucht eine Affinität zu graphischer Illustration.",
          but:    "Das läßt sich auslagern." },
        { demand: "Der Dozent muß die Pipeline zur Generierung der Inhalte entwickeln.",
          but:    "Sie ist wiederverwendbar." },
        { demand: "Der Dozent muß ein komplexes Produktionsstudio beherrschen.",
          but:    "Das läßt sich auslagern." },
        { demand: "Der Dozent muß alle Details der Vorlesung kennen und frei sprechen können.",
          but:    "Ein Teleprompter hilft." }
    ],
    en: [
        { demand: "The lecturer needs an affinity for graphical illustration.",
          but:    "This can be outsourced." },
        { demand: "The lecturer has to develop the pipeline for generating the content.",
          but:    "It is reusable." },
        { demand: "The lecturer has to master a complex production studio.",
          but:    "This can be outsourced." },
        { demand: "The lecturer has to know all details of the lecture and be able to speak freely.",
          but:    "A teleprompter helps." }
    ]
}

