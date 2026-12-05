# The New trysoup.dev

A static site that presents a company and all its projects. Every text comes from `site.json` at runtime; the code holds only interface words.

React 19, TypeScript (strict), Vite. No router, CSS framework or runtime font service.

## Build

    npm install
    npm run zip     # builds, then writes dist.zip (index.html at the archive root)

`npm run build` alone writes the `dist/` folder. Open it with any static server, for example `cd dist && python -m http.server 8000`.

## Test with awkward data

    npm run build
    cp public/site.stress.json dist/site.json
    cd dist && python -m http.server 8000

## Notes

<!-- Up to 300 words. Draft below: edit it so it is true to you. -->

**Who I designed for.** A visitor who is not an engineer. The first screen says what the company is in its own words, and each project card answers three questions: what it does, who it is for, and whether it can be used today.

**Main decisions.**
- Projects are grouped by status ("Ready to use" first, then beta, in development, archived) and sorted with featured projects first, so status is visible without reading.
- One normalizing step (`src/lib/data.ts`) turns missing, `null`, empty and wrong-type values into the same "absent", so components never check for them.
- Data is rendered as text only. Links accept `http`, `https` and `mailto`. Remote images are shown as a link, because the page must make no outside requests.
- Hash routing (`/#/projects/<id>`) works on any static host. Fonts are bundled.
- Search, status filters, dark theme with a switch, copy button for the install command, parent and child links, visible focus, and reduced motion are included.

**What I would change next.** Run Lighthouse and Firefox/Safari checks, add automated checks for the data cases, and show images from other hosts when the hosting allows it.

**AI use.** I used an AI tool for the design of the pages and for some small fixes.

## Structure
- `public/` — site.json, site.stress.json, images (copied to the dist root)
- `src/lib/` — `types.ts`, `data.ts` (load and normalize), `safe.ts` (URL safety), `status.ts`, `theme.ts`
- `src/router.ts` — hash routing; `src/pages/` Home and Project; `src/components/`
- `scripts/zip.mjs` — dependency-free zip writer
- `docs/frontend-brief-en.pdf` — the brief
