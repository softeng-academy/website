/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

import { defineConfig }  from "astro/config"
import sitemap           from "@astrojs/sitemap"
import robotsTxt         from "astro-robots-txt"
import tailwindcss       from "@tailwindcss/vite"
import fs                from "node:fs"
import path              from "node:path"
import { fileURLToPath } from "node:url"

/*  reduce a built `_astro/` filename to a short, stable, lower-case base with
    no Astro virtual-module markers or Vite content hash  */
function deHash (file) {
    const ext  = path.extname(file)
    if (ext === ".map")  /*  recurse for double extensions like ".js.map"  */
        return deHash(file.slice(0, -ext.length)) + ext
    let   base = file.slice(0, -ext.length)
    base = base.replace(/\.astro_astro_type_script.*$/, "")  /*  Astro component-script suffix  */
    base = base.replace(/@_@astro$/, "")                     /*  Astro virtual-module marker     */
    base = base.replace(/\.[A-Za-z0-9_-]{8,}$/, "")          /*  trailing Vite content hash      */
    return base.toLowerCase() + ext
}

/*  post-build integration: rename every hashed file under dst/_astro/ to its
    de-hashed name and rewrite all references to it across the emitted text
    files (HTML/CSS/JS/maps). Runs once, after Astro has finished writing the
    output, so it uniformly covers both the page CSS and the client islands
    (component scripts + their imported CSS) that Astro hashes itself.  */
function deHashAssets () {
    return {
        name: "de-hash-assets",
        hooks: {
            "astro:build:done": ({ dir }) => {
                const root      = fileURLToPath(dir)
                const assetsDir = path.join(root, "_astro")
                if (!fs.existsSync(assetsDir)) return

                /*  build old->new map for every hashed asset (stylesheets,
                    scripts, source maps, fonts), skipping renames that would
                    collide. The optimized images are left alone, as their
                    hash distinguishes the size variants of one source image.
                    References are rewritten by bare filename, so both
                    "/_astro/<file>" links and bare url(<file>) refs inside
                    CSS are covered.  */
                const renames = {}
                const taken   = new Set(fs.readdirSync(assetsDir))
                for (const file of fs.readdirSync(assetsDir)) {
                    if (!/\.(css|js|map|woff2?|ttf|otf|eot)$/i.test(file)) continue
                    const next = deHash(file)
                    if (next === file || taken.has(next)) continue
                    renames[file] = next
                    taken.add(next)
                    fs.renameSync(path.join(assetsDir, file), path.join(assetsDir, next))
                }
                if (!Object.keys(renames).length) return

                /*  rewrite references across all emitted text files.  */
                const rewrite = (d) => {
                    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
                        const p = path.join(d, entry.name)
                        if (entry.isDirectory()) { rewrite(p); continue }
                        if (!/\.(html|css|js|map|xml)$/.test(entry.name)) continue
                        let text    = fs.readFileSync(p, "utf8")
                        let changed = false
                        for (const [ from, to ] of Object.entries(renames))
                            if (text.includes(from)) { text = text.replaceAll(from, to); changed = true }
                        if (changed) fs.writeFileSync(p, text)
                    }
                }
                rewrite(root)
            }
        }
    }
}

export default defineConfig({
    output: "static",
    outDir: "dst",
    site:   process.env.SITE_URL ?? "https://softeng.academy",

    /*  every page is emitted as "<route>/index.html" (the default "directory"
        build format) and hence canonically addressed with a trailing slash.
        Pinning the route matching to "always" keeps the dev and preview servers
        from also answering the slash-less variant, so a missing slash surfaces
        locally instead of only in production.  */
    trailingSlash: "always",

    /*  German is served below "/de/" and English below "/en/". The root is no
        fixed redirect to the default locale, as its own page selects the
        language of the visitor (see `src/pages/index.astro`).  */
    i18n: {
        locales:       [ "de", "en" ],
        defaultLocale: "de",
        routing:       { prefixDefaultLocale: true, redirectToDefaultLocale: false }
    },

    build: {
        inlineStylesheets: "never"
    },
    integrations: [
        /*  the root page redirects only, so it is kept out of the sitemap  */
        sitemap({ filter: (page) => new URL(page).pathname !== "/" }),
        robotsTxt(),
        deHashAssets()
    ],
    vite: {
        plugins: [ tailwindcss() ]
    }
})
