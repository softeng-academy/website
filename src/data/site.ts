/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  central site configuration and company facts for the SEA website  */
export const site = {
    title:       "Software Engineering Academy (SEA)",
    description: {
        de: "Die gemeinnützige SEA Software Engineering Academy gGmbH unterstützt die Lehre von " +
            "Software Engineering und Software Architecture: mit Lehrinhalten, Vorlesungen und Technologie.",
        en: "The non-profit SEA Software Engineering Academy gGmbH supports the teaching of " +
            "Software Engineering and Software Architecture: with teaching content, lectures, and technology."
    },
    url:         "https://softeng.academy",
    author:      "SEA Software Engineering Academy gGmbH",

    /*  the light brown of the page cover, used for the browser toolbar tint
        on mobile. Kept in sync with `--brown-3xl` in `styles/theme.css`.  */
    themeColor:  "#DC8E40",

    company: {
        name:         "SEA Software Engineering Academy gGmbH",
        founded:      { de: "August 2021", en: "August 2021" },
        register:     { de: "HRB 26 92 37 (Amtsgericht München)", en: "HRB 26 92 37 (Local Court of Munich)" },
        shareholders: "Dr. Ernst Denert, Dr. Ralf S. Engelschall",
        director:     "Dr. Ralf S. Engelschall",
        vatId:        "DE 351 992 667",
        street:       "Weblinger Weg 28",
        city:         "85221 Dachau",
        country:      { de: "Deutschland", en: "Germany" },
        email:        "contact@softeng.academy",
        phone:        "+49 8131 7799780"
    }
} as const

