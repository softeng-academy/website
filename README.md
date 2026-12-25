
Software Engineering Academy (SEA) Website
==========================================

Static website of the *SEA Software Engineering Academy gGmbH*, based on
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

Usage
-----

```sh
npm install          # install dependencies
npm start dev        # run development server
npm start build      # lint and build website into dst/
npm start preview    # preview the built website
```

Deployment
----------

Every push to `main` builds the website and deploys `dst/` to GitHub Pages, served under
https://softeng.academy. The custom domain is configured in the GitHub Pages settings of the
repository, as a `CNAME` file is ignored for deployments through GitHub Actions.

Structure
---------

- `.github/workflows/static.yml`: the GitHub Actions workflow deploying to GitHub Pages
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

