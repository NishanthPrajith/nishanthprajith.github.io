# Portfolio redesign: design brief

Hand-off for `/pdlc-plan`. Decisions are final unless marked placeholder. Evidence lives in the tickets (`issues/`), screenshots (`research/`) and three local prototype branches in the `nishanthprajith-redesign` worktree: `prototype/visual-language-02`, `prototype/album-ui-05`, `prototype/project-sheet-06` (each builds on the last; none pushed). Prototype code shows intent; it is not the implementation.

## 1. What this is

A personal site for Nishanth: work leads, photography is a quieter second identity, and the page doubles as a résumé. Taste: clean, minimal, editorial, text-first, with crisp motion and storytelling. References: felixhaas.io (the main model), molly.studio, tutundzhian.com, jeewoonlee.com, shedsgns.me, grok.com data pages, designsystems.surf. Teardown in `research/visual-references.md`.

## 2. Structure: one page and sheets, no routes

- Everything lives on the main route `/` (hash routing stays). Project and album views are full-screen **sheets** over the page, driven by the query string: `?project=<id>`, `?album=<key>&photo=<n>`. Back button and deep links work. The page underneath keeps its scroll position.
- The only other route is the hidden `/curiosity` Easter egg (line-drawn sculpture that changes shape on click). Keep it, no visible link for now.
- No top nav, no footer. Navigation is the glass **chapter pill** at the bottom (current chapter plus progress ring; opens a list that jumps to chapters). The site logo closes the page.
- Chapters, in order: Hello, What I do now, Things I built, How I got here, What I care about, The camera, Now (closing). Names are provisional, see copy.

## 3. Visual language (ticket: visual language)

- **Theme:** light, white page, no dark theme. Ink `#111`, grey `#73808c`, unread text `#aeb6bd`. One accent, electric blue `#0d1eff`, used for the reading dot, progress ring and sticker shadows. A fixed blue glow along the bottom edge of the viewport.
- **Type:** Inter, weight 500 everywhere. Body about 23px in a 580px column, centred. Headline up to about 86px, balanced over two lines. Hierarchy comes from ink versus grey, not size. Fraunces black italic is reserved for optional album cover lettering and is not used in the Gallery.
- **Structure:** no dividers, cards or boxes. Space and small grey labels separate sections. Media is rounded (about 14-16px) and may be wider than the text column.
- **Reading line (Felix):** at 40vh the paragraph nearest the line turns ink, the others stay grey, and a small blue dot marks the line.
- **Stickers:** six SVG stickers (F1 car, camera, football, code, pen nib, paper plane) with a white die-cut edge and a blue-tinted shadow, around the headline. Partly hidden under 700px.
- **Top of page:** three live clocks (India, New York, London) and a time-aware greeting.
- **What I care about:** coding, F1, football, photography and design as inline words; hovering one reveals a small artefact (tap on touch).
- **Projects list:** plain title rows. A thumbnail slides into the right margin on hover; below 1100px the row shows its description instead and the thumbnail goes inline.
- **How I got here:** four stops (India, New York, McKinsey, London) in body type with the reading line, no timeline graphics. Education and earlier roles live here as plain sentences.

## 4. Photography (tickets: albums, album UI)

- **Albums** are place groups, about five: Paris (merges Paris, Eiffel Tower, Palais Garnier, Louvre), Versailles, London (with Windsor Castle), Scotland, Silverstone. Seven Sisters and St Paul's stay out for now. Covers, order and dates in the prototype are placeholders (see `issues/04-photography-albums.md`).
- **Gallery (on the main page):** one album hangs at a time, centred, at its real aspect ratio with a soft blue shadow and lots of white space. Under it: name, "Month Year, N photos", then a wrapping text index of album names with ←/→. It scales to many albums. The earlier four-photo teaser is dropped.
- **Album sheet:** clicking the cover opens a full-screen sheet of justified rows at real aspect ratios, nothing cropped, thumbnails only. Close button and Esc.
- **Viewer:** click a photo for the full-size photo, ←/→ buttons and keys, Esc, a caption of place and month, camera settings only here, and "n / total".
- **No** horizontal drag, no separate `/photography` route, no lettering-on-photo covers, no themed layouts (airport, passport, facade and plan grid were tried and rejected).

## 5. Projects (ticket: project pages)

- Seven projects. Each row on the main page opens a **project sheet**.
- **Sheet:** editorial opening (big title, one-line description, a facts row, a wide hero image), then the body, then "Next project" at the bottom. Close and Esc at the top, and "n / 7".
- **Body:** the existing typed content blocks (heading, text, image, video, code, table, bar and line charts) stay as the dynamic system. Text in one 580px column; images, charts, tables and video break out to about 1000px; a run of three or more images becomes a horizontal strip with a visible edge peek. A page is whatever blocks the project has, so thin projects (weather, e-commerce, password reveal) are short and image-led; no second template.
- Facts row: links today; role, stack and year are placeholders for the owner.
- Open: whether the long wildfire page needs a table of contents.

## 6. Motion (ticket: motion principles)

1. One signature moment: the headline resolving word by word, with blur. Everything else answers an action or is a quiet reveal.
2. Stickers pop in once and rest; a gentle bob on hover only.
3. Scroll reveals use one recipe: fade plus 12px rise, 0.6s, ease-out, triggered once at about 15% in view, siblings staggered 60ms. No blur.
4. Album sheet, project sheet and viewer share one open motion: 0.35s fade with a small rise, plain fade on close. The viewer photo adds a slight scale.
5. No page transitions (nothing is a route).
6. Horizontal drag only on the project image strip and the path if it overflows on phones, always with a visible edge peek.
7. `prefers-reduced-motion` removes movement and keeps opacity changes. Hover-only effects get a focus or tap equivalent; touch gets no hover effects.
8. The chapter dot stays. No parallax, scroll-jacking or pinned sections.

Timings are proposals; the owner reviews them live.

## 7. Copy (ticket: copywriting)

Voice and a first draft for every slot are in `research/copy-draft.md`: first person, plain, reflective, short noun-phrase labels, lessons over metrics, soft sign-off, a ban list. Facts only the owner has stay as `[brackets]`: McKinsey's location in Feb 2023, move dates, per-project role, stack and year, whether to show the 3.95 grade, and which one-liner options to use. The headline "Building software worth using" and the role line stay. Education facts: The City College of New York, B.S. Computer Science, Aug 2019 to Dec 2022, grade 3.95; SkillsUSA New York State web design winner in 2017 and 2018.

## 8. Quality floor

- **Accessibility:** sheets are dialogs that trap focus, close on Esc and return focus to the opener; every photo has alt text (place name by default); text contrast meets WCAG AA (check the pale `#aeb6bd`, which is intentionally low for unread text); the chapter pill is keyboard operable; reduced motion per section 6. The prototypes do not yet meet all of this (focus return, alt text).
- **Photo loading:** the cover, index and sheet grid load 800px thumbnails only; full-size files load only in the viewer, which preloads just the previous and next photo. Use fixed aspect ratios and lazy loading to avoid layout shift. Thumbnails and ratios already exist in the data.
- **Hosting:** stay on gh-pages with hash routing. The existing deploy scripts prune and verify the 3.8GB of photos; keep them and make sure new covers and thumbnails survive them. No hosting redesign.
- **SEO and sharing:** hash routing means previews only see the home page. Accept it: one good title, description and share image, no per-project previews.
- **Responsive:** single column with type reduced about 10-30% on phones; checked at 390px only so far.

## 9. Build order for `/pdlc-plan`

1. Tokens, type, colours, glow, reduced-motion base.
2. Main-page chapters, reading line, clocks, stickers, chapter pill, signature headline, shared reveal.
3. Gallery, album sheet and viewer, with real covers and order.
4. Project list and project sheet, block renderer, image strip, next project.
5. Copy and placeholders: owner fills the brackets and picks options.
6. Accessibility pass and photo loading and deploy checks.

## 10. Not decided or not checked

- Real-time motion feel; touch swipe in the viewer; phone widths other than 390px; stickers on touch.
- Wildfire page end to end; table of contents; keyboard focus order.
- Visible link to `/curiosity`; whether the closing chapter gets a contact line.
- Cover picks, photo order, album dates (placeholders).

## Out of scope

Building the redesigned site. Publishing the final copy into it (the owner does that).
