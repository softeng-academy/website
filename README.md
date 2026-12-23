
Software Engineering Academy (SEA) Website
==========================================

Static website of the *SEA Software Engineering Academy gGmbH*, based on
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

Its skeleton (header with pull-down navigation, sections, scroll reveal,
modals, footer) is derived from the website of [ASE](https://ase.tools).
Its theme is the SEA corporate design: SEA colors, SEA fonts, and the SEA swing.

Usage
-----

```sh
npm install          # install dependencies
npm start dev        # run development server
npm start build      # lint and build website into dst/
npm start preview    # preview the built website
```

Structure
---------

- `src/pages/index.astro`: the root page, redirecting to the language of the visitor
- `src/pages/de/`: the pages, one file per German route, composed of sections
- `src/pages/en/`: the English routes, each rendering its German page
- `src/components/Section-*.astro`: the page sections
- `src/components/Widget-*.astro`: the reusable building blocks
- `src/components/Feature-*.astro` and `Modal-*.astro`: page-wide behavior
- `src/data/`: company facts, navigation, tenets, didactics, and student voices
- `src/data/i18n.ts`: the languages, the route mapping, and the text picker
- `src/styles/theme.css`: the SEA colors, fonts, and shared utilities
- `src/fonts/`: WOFF2 subsets of the SEA fonts
- `src/assets/`: the images, optimized at build time
- `public/assets/`: the logos and icons, served as they are

Languages
---------

- The site is bilingual: German is served from `/de/`, English from `/en/`,
  each under route paths of its own (see `routes` in `src/data/i18n.ts`).
- Every component picks its text via `useLang(Astro)`: `t(de, en)` for
  strings and `href(path)` for internal links, which are always given as
  German route paths without the `/de` prefix.
- Whole blocks of markup are given once per language, as the sibling
  elements `<T lang="de">` and `<T lang="en">` of `Widget-Lang.astro`.
- The header carries the language switch, which stores the choice in the
  `localStorage` key `sea-lang`.
- The root `/` redirects to `/de/` or `/en/`: the stored choice wins, else
  the first German or English entry of the browser languages, else English
  (see the inline script in `src/pages/index.astro`). All other pages are
  served as requested, without any redirect.

Theme
-----

- `Widget-Swing.astro` draws the SEA swing.
- `Widget-Cover.astro` lays out a page cover: a full-width brown panel,
  bounded by the horizontal swing along its bottom edge.
- `Widget-Swing-Band.astro` lays a full-bleed band behind a section, bounded
  by the horizontal swing.

