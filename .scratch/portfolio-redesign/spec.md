Status: ready-for-agent
Source: brief.md (decisions and rationale), issues/ (evidence), research/copy-draft.md (copy)

# Portfolio redesign: build spec

## Problem Statement

A visitor to Nishanth's portfolio today meets ten stacked blocks, a bottom-sheet project viewer and a horizontal photo carousel. It looks like most developer portfolios, hides the person, treats photography as an afterthought, and does not read as the résumé it also has to be. Nishanth wants a site that feels like a personal letter: work first, a quieter photography identity, education and story told in plain sentences, with crisp motion and nothing decorative.

## Solution

One light, text-first page told in chapters, in the spirit of felixhaas.io and molly.studio. A word-by-word headline opens it. A reading line turns the paragraph being read to ink. A chapter pill at the bottom is the only navigation. Projects and photo albums open as full-screen sheets over the page, so the page never changes route and deep links still work. Photography is a Gallery: one album at a time, shown at its real aspect ratio, opening into a justified-rows sheet and a single-photo viewer. Copy is first person, plain and specific.

## User Stories

Visitor, general
1. As a visitor, I want the first screen to tell me who Nishanth is and what he does, so that I know within seconds whether to keep reading.
2. As a visitor, I want the headline to resolve word by word on a blank screen, so that the site has one memorable opening moment.
3. As a visitor, I want a time-aware greeting and live clocks for India, New York and London, so that the page feels like a person in a place.
4. As a visitor, I want stickers for F1, camera, football, code, pen nib and paper plane around the headline, so that I see his interests before I read about them.
5. As a visitor on a phone, I want fewer stickers and a single readable column, so that nothing overlaps the text.
6. As a visitor, I want the paragraph I am reading to be ink and the rest grey, so that I always know where I am.
7. As a visitor, I want a small dot marking the reading line, so that the highlighting feels deliberate.
8. As a visitor, I want sections separated by space and a small grey label, not boxes or dividers, so that the page stays calm.
9. As a visitor, I want content to ease in once as I scroll, so that the page feels alive without being busy.
10. As a visitor who prefers reduced motion, I want movement removed and only fades kept, so that the site is comfortable.
11. As a visitor on touch, I want hover-only effects to work on tap, so that I miss nothing.

Chapter navigation
12. As a visitor, I want a glass pill at the bottom showing the current chapter and a progress ring, so that I know where I am in the page.
13. As a visitor, I want to open the pill and jump to any of the seven chapters, so that I can skip around.
14. As a keyboard user, I want to operate the pill with the keyboard, so that navigation does not need a mouse.
15. As a visitor, I want no top nav and no footer, so that the page is just the letter and its sign-off.

Work and background
16. As a recruiter, I want a plain statement of his current role and what he works on, so that I can place him quickly.
17. As a recruiter, I want education (City College of New York, B.S. Computer Science, 2019 to 2022) and SkillsUSA wins told in the story, so that the site works as a résumé without a CV block.
18. As a visitor, I want a four-stop path (India, New York, McKinsey, London) in plain sentences, so that I understand his route.
19. As a visitor, I want his interests (coding, F1, football, photography, design) as inline words that reveal a small artefact on hover or tap, so that his personality shows without a list.
20. As a visitor, I want a closing line and the site logo, so that the page ends with a sign-off.

Projects
21. As a visitor, I want the seven projects as plain title rows, so that I can scan them.
22. As a desktop visitor, I want a project's thumbnail to slide into the right margin on hover or focus, so that I can preview it.
23. As a visitor on a narrow screen, I want each row to show its description and an inline thumbnail, so that nothing depends on hover.
24. As a visitor, I want a project to open as a full-screen sheet over the page, so that I do not lose my place.
25. As a visitor, I want the sheet to open with a big title, one-line description, a facts row and a wide hero image, so that it reads as an editorial opening.
26. As a visitor, I want the body in a single narrow column with images, charts, tables and video breaking out wider, so that long write-ups stay readable.
27. As a visitor, I want a run of three or more images to become a horizontal strip with a visible edge peek, so that screens can be browsed side by side.
28. As a visitor, I want a short project to be a short sheet, so that thin projects are not padded.
29. As a visitor, I want a "Next project" link at the bottom and Close and Esc at the top, so that I can move on or leave easily.
30. As a visitor, I want the address to carry `?project=<id>` so that I can share a project and the back button closes the sheet.
31. As a visitor, I want links to GitHub and the live site in the facts row, so that I can go to the source.

Photography
32. As a visitor, I want one album at a time shown at its real aspect ratio, so that no photo is cropped.
33. As a visitor, I want the album name and "Month Year, N photos" under it, so that I know what I am looking at.
34. As a visitor, I want a text index of album names with ← and → so that I can switch albums.
35. As a visitor, I want the index to wrap and cope with many albums, so that adding albums later does not break the layout.
36. As a visitor, I want clicking the cover to open a full-screen sheet of justified rows at real ratios, so that I see the whole album.
37. As a visitor, I want a photo to open full-size in a viewer with ←/→ buttons and keys, Esc, place and month, and "n / total", so that I can browse in order.
38. As a visitor, I want camera settings only in the viewer, so that the grid stays clean.
39. As a visitor, I want the address to carry `?album=<key>&photo=<n>`, so that I can share a photo and the back button steps out.
40. As a visitor on a slow connection, I want only small thumbnails in the grid and the next and previous photo preloaded in the viewer, so that albums open fast.

Accessibility
41. As a screen-reader user, I want every sheet to be a dialog with a name, so that I know I have entered it.
42. As a keyboard user, I want focus trapped in an open sheet and returned to what opened it on close, so that I do not get lost.
43. As a screen-reader user, I want alt text on every photo defaulting to its place name, so that images carry meaning.
44. As a low-vision user, I want text contrast to meet WCAG AA (apart from the deliberately dim unread text), so that I can read the page.

Owner
45. As the owner, I want copy slots in one place with placeholders where I have to supply facts, so that I can write the final words without hunting.
46. As the owner, I want to add an album or project by adding data, so that the site grows without redesign.
47. As the owner, I want the hidden `/curiosity` page kept, so that the Easter egg survives.
48. As the owner, I want the existing deploy to keep working with the new covers and thumbnails, so that shipping is unchanged.

## Implementation Decisions

- **Shape.** One main route; project and album views are sheets driven by query parameters (`project`, `album`, `photo`) on hash routing. The page underneath keeps its scroll. `/curiosity` stays as the only other route, hidden. The old `/photography` route and the bottom-sheet project viewer are removed.
- **Chapters** (provisional names): Hello, What I do now, Things I built, How I got here, What I care about, The camera, Now. The chapter pill reads them from one list.
- **Visual tokens.** Light only. Ink `#111`, grey `#73808c`, unread `#aeb6bd`, accent `#0d1eff` used for the dot, ring and sticker shadows. A fixed blue glow on the bottom viewport edge. Inter at weight 500 for everything; body about 23px in a 580px column; headline up to about 86px over two lines; hierarchy by ink against grey. Media rounded 14 to 16px.
- **Reading line** at 40vh: the nearest paragraph or stop turns to ink, others stay grey; a dot marks the line.
- **Motion.** One signature moment (the word-by-word headline with blur). Shared reveal recipe: fade plus 12px rise, 0.6s ease-out, once at about 15% in view, siblings staggered 60ms, no blur. Shared sheet and viewer open: 0.35s fade with a small rise; close is a fade; the viewer photo adds a slight scale. Stickers pop once, bob on hover only. No page transitions, parallax or pinning. Reduced motion keeps opacity changes only. Hover-only effects have a focus or tap equivalent.
- **Gallery.** One album at a time at its photo's real aspect ratio (height capped near half the viewport), soft blue shadow, name and "Month Year, N photos" below, a wrapping text index with ←/→. Albums are place groups: Paris (merging Paris, Eiffel Tower, Palais Garnier, Louvre), Versailles, London (with Windsor Castle), Scotland, Silverstone. Cover, order and dates are placeholders.
- **Album sheet** as a portal over the page, locking body scroll; justified rows at real ratios using thumbnails; Close and Esc. **Viewer** loads the full-size photo and preloads only the previous and next.
- **Project sheet.** Editorial opening (title, one-line description, facts row, wide hero), then the body from the existing typed content blocks (heading, text, image, video, code, table, bar and line charts), "Next project", "n / 7". Text column 580px; media up to about 1000px; a run of three or more images becomes a horizontal strip. One template for all seven projects.
- **Projects list.** Title rows with a margin thumbnail on hover or focus; below 1100px the description and an inline thumbnail.
- **Copy** comes from the copy draft: first-person voice rules, slot drafts, labels. Facts only the owner has stay as visible bracketed placeholders, never guessed.
- **Education** appears only inside "How I got here" as plain sentences.
- **Accessibility.** Sheets are dialogs that trap focus and return it on close; photos have alt text defaulting to the place name; chapter pill keyboard operable; contrast at WCAG AA except intentional unread grey.
- **Performance and hosting.** Grid and index use 800px thumbnails; full-size only in the viewer; fixed aspect ratios and lazy loading. Keep gh-pages, hash routing and the existing photo prune and verify deploy scripts; new covers and thumbnails must survive them.
- **SEO.** One good home-page title, description and share image; no per-project previews.
- **Prototype origin.** The prototype branches (`prototype/visual-language-02`, `prototype/album-ui-05`, `prototype/project-sheet-06`) show the intended look and mechanics. They are throwaway and use prototype-only shortcuts (global-CSS `!important` overrides, duplicated album data for the `?more=` test, a leftover old `/photography` component). Reimplement them cleanly.
- **Data model.** Albums and projects stay data-driven (existing gallery data files and the project card list with typed blocks); adding either must not need layout changes.

## Testing Decisions

- **One seam, the highest:** render the real main page at a given URL (memory or hash history) and test only what a visitor can do or perceive. No tests of internal components, hooks or styles.
- **A good test** drives the page like a visitor (open a URL, click, press keys) and asserts on roles, names, visible text, URL query and focus.
- **Covered at that seam:**
  - `?project=<id>` opens a dialog with the right title, links, body blocks and "Next project"; Esc and Close remove it and restore focus.
  - `?album=<key>&photo=<n>` opens the album sheet and viewer with the right "n / total"; ←/→ keys and buttons change the photo; Esc steps back one level.
  - Gallery index switches albums; it copes with a large number of albums.
  - The chapter pill lists the seven chapters and is keyboard operable.
  - The grid uses thumbnail URLs; the viewer uses full-size URLs.
  - Photos have alt text; dialogs trap and return focus.
  - Reduced-motion preference removes movement classes.
- **Not covered by tests, checked by hand with Playwright screenshots:** motion timing and feel, visual language, responsive layout, touch behaviour, scroll-linked reading line.
- **Prior art:** the existing curiosity test renders a component with `react-dom` and `act` and asserts with `jest-dom` matchers and accessible names. Same tooling (`react-scripts test`, Testing Library, jest-dom).

## Out of Scope

- Dark theme, a global top nav or footer, per-project or per-album routes, per-project share previews.
- Horizontal drag in photography; ornate cover lettering (parked); themed album layouts (airport, passport, facade, plan grid).
- A downloadable CV, print view or skills list.
- Writing the final copy (the owner supplies facts and picks wording); real cover picks and photo order.
- Hosting redesign or changing the photo deploy scripts.
- Route transitions, parallax, scroll-jacking.

## Further Notes

- Placeholders to be filled by the owner: McKinsey's location in Feb 2023, move dates, per-project role, stack and year, whether to show the 3.95 grade, project one-liner choices, covers, order and album dates. Two draft lines (curve fitting "forty years", weather "the day as a shape") need verifying.
- Open: a table of contents for the long wildfire sheet; a visible link to `/curiosity`; a contact line in the closing chapter.
- Known gaps from the prototypes: stickers on touch, phone widths other than 390px, keyboard focus order, touch swipe in the viewer, the full wildfire sheet end to end.
- Suggested ticket order (to be cut into implementation tickets): tokens and type; main-page chapters and signature motion; Gallery, album sheet and viewer; project list and sheet; copy slots; accessibility and photo loading.
