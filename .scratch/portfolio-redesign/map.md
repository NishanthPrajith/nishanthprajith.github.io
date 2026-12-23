Label: wayfinder:map

# Portfolio redesign

## Destination

A **design brief** for the portfolio redesign: visual language, main-page narrative and copy direction, photography albums, project pages, and motion. Ready to hand to `/pdlc-plan`. The brief is the deliverable, not the redesigned site.

## Notes

- Domain: personal portfolio (React 18 / CRA / SCSS / GSAP, deployed with gh-pages). Owner works at McKinsey and shoots photography as a second identity. No GLOSSARY.md yet.
- Audience: personal-first. Work is the lead, photography a clearly separate second identity.
- Taste: clean, minimal, editorial, text-first, with crisp animation and storytelling. References: felixhaas.io, grok.com/data/the-asymmetry-of-token-consumption, grok.com/news/grok-business, designsystems.surf/articles/ai-guess-zones-design-system, tutundzhian.com, molly.studio (the owner likes its writing voice and visual style; a plain-text fetch could not read its visuals, so use Playwright).
- Playwright may be used to look at any reference or the live site.
- Prototypes are allowed to settle "how should it look" questions. They live in the worktree `../nishanthprajith-redesign` (branch `redesign`), never in the main checkout. Prototype code is not the deliverable.
- The site doubles as a résumé: education and similar facts belong on it.
- Both layout/visual design and copy are in scope: the brief sets the narrative arc and voice. The owner writes the final words.
- Horizontal drag carousels may stay where they earn it; they are not banned.

### Settled while charting

- Photography is its own route, with a curated teaser on the main page. Albums are place groups, each with a chosen cover. The Eiffel Tower, Palais Garnier and Louvre groups merge into one "Paris" album (about 6 albums, down from 9).
- Main page is a chapter structure with restrained scroll-reveal motion (GSAP is already a dependency).
- Each of the 7 projects gets its own page or route, replacing the bottom sheets.
- Theme (light or dark) is decided by prototyping both, not up front.

### Facts about the current site

- Main page: 10 stacked blocks (intro, bio, achievements, projects carousel, McKinsey, photography blurb, photo carousel, closing, footer). Routes: `/`, `/curiosity`, error page.
- About 234 photos in 9 groups. Only 10 are marked highlights, all from Versailles. Photo `title` holds raw EXIF text, not a caption. `location` and `href` are unused.
- Fonts: Marcellus (display), DM Sans (body), DM Mono (code). Light theme only. Tokens are CSS variables in `src/App.scss`.

## Decisions so far

<!-- one line per closed ticket -->

- [Visual teardown of the six references](issues/01-visual-reference-teardown.md): all six are light, single sans family, narrow text column, rounded oversized media, restrained 0.3-0.9s motion; molly.studio and tutundzhian.com use drag rows. Detail in `research/visual-references.md`.
- [Main page narrative, chapters and voice](issues/03-main-page-narrative.md): now-first spine, first-person plain voice, six chapters, all 7 projects in a molly-style drag row, photography as a late reveal with a 3-5 photo teaser; site also acts as a résumé.
- [Résumé content](issues/08-resume-content.md): no skills list, résumé block or CV; education and earlier roles are plain sentences in chapter 4. Education: City College of New York, BS Computer Science, Aug 2019 - Dec 2022 (grade 3.95, shown or not at the owner's choice).
- [Photography albums](issues/04-photography-albums.md): five albums (Paris 81, Versailles 50, London 54, Scotland 41, Silverstone 8), random placeholder covers and a 4-photo teaser, EXIF-derived dates, album-level captions, all photos in a deliberate order.
- [Visual language](issues/02-visual-language.md): light, white page, Inter 500, 580px centred column, electric-blue accent and a fixed bottom glow from the current intro; Haas reading line plus word-by-word headline, six drawn stickers around the headline, no dividers, projects as title rows, albums as cover-art drag row. Owner approved the last prototype ("I like this very much"); polish comes later.
- [Album index and viewer UI](issues/05-album-ui.md): Gallery on the main page: one album at a time at its real aspect ratio, a wrapping text index, click opens a full-screen justified-rows sheet then a viewer, state in the URL; no separate photography route (overrides the earlier route decision), no horizontal drag in photography. Prototype on local branch `prototype/album-ui-05`.
- [Project pages: routes and editorial layout](issues/06-project-pages.md): projects open as a sheet over the main page (`?project=<id>`, no route); editorial opening, 580px text column with wide media, image runs as a strip, existing block system kept, thin projects just shorter; next-project link. Prototype on local branch `prototype/project-sheet-06`.
- [Motion and storytelling principles](issues/07-motion-principles.md): one signature moment (the headline), one shared scroll-reveal recipe (fade, 12px rise, 0.6s, no blur), shared sheet open motion, no page transitions, drag only on the project strip and path, reduced motion keeps fades only, chapter dot stays.
- [Copywriting: voice and copy for every section](issues/09-copywriting.md): Felix-Haas-style voice rules and a first draft for every slot in `research/copy-draft.md`; facts only the owner has stay as `[brackets]`.
- Closing pass (global shell, `/curiosity`, photo loading, hosting, accessibility, SEO, hand-off): no top nav or footer, the chapter pill is the navigation; `/curiosity` stays hidden; thumbnails only until the viewer, preload neighbours; keep the existing deploy scripts; accessibility baseline listed; accept home-page-only share previews; hand-off is `brief.md`.

## Not yet specified

Nothing left. See [the brief](brief.md).

## Out of scope

- Building the redesigned site (separate work after the brief).
- Publishing the final copy into the built site (the owner does that). Drafting the copy is ticket: [Copywriting](issues/09-copywriting.md).
