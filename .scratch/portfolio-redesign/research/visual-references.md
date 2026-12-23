# Visual teardown of the six references

Method: headless Chromium via Playwright 1.66, each page loaded at 1440x900 and 390x844 (mobile emulation), screenshots (top, two mid-scroll stops, full page), computed styles read from the DOM, then scrolled in 80%-viewport wheel steps. No page blocked access (all HTTP 200). Captured 2026-12-20. Screenshots sit beside this file as `<site>-<width>-{top,scroll4,scroll8,full}.png`; the headless browser could not show real-time motion, so motion is inferred from CSS (transitions, animations, transforms, opacity state before/after scroll) plus what changed between frames. Nothing was recorded as video.

No site had horizontal overflow at 390px (scrollWidth == 390 on the four checked: felixhaas, tutundzhian, molly, designsystems.surf).

## 1. felixhaas.io (long-form personal story)

- Typography: Geist (variable 100-900), one family only. Body and "headline" paragraphs are all 24px / 33.6px line-height / weight 500 / tracking -0.36px (desktop); 21px / 29.4px on mobile. Section labels (h2, e.g. "The beginning") are tiny: 15px / 500 / grey #737373. No size hierarchy by scale; hierarchy is by colour only (see below).
- Colour: white #fff, ink #1d1d1f, inactive text #737373 / #86868b. Single light theme. The paragraph at the "reading line" (CSS var `--reading-line: 40vh`) goes ink-black; everything else stays grey. Effect seen in scroll4 screenshot: one paragraph dark, the rest grey, text near the bottom blurred.
- Grid: one column, `--measure: 600px`, left-aligned and offset from centre (text starts at x=420 of 1440). `--gap: 32px` between paragraphs. Huge vertical air between sections (about 64px+ above labels, page is 15,664px tall for text).
- Imagery: rare. 16px-radius images at 540x360, lazy-loaded, inline in the column.
- Navigation and footer: no top nav. A floating glass "island" pill fixed at the bottom (`--island-bottom: 32px`, backdrop blur 20px saturate 1.8) shows the current chapter name ("The beginning") with a progress spinner; it lists chapters (Early life, The beginning, Building at scale, ...) so it doubles as a table of contents. A round black dot cursor-marker sits in the left margin at the reading line. A fixed `edge-blur` layer blurs text at the viewport edges. No footer found; ends with "To be continued" and "Credits" sections.
- Motion (from CSS): word and letter staged intro (`letter-word-fade`, `letter-word-focus` keyframes) for "Hi, I am Felix Haas."; page loads as a single centred line on white. Easing library of 8+ custom curves (`--ease-settle`, `--ease-spring`, ...) and spring-like `linear()` curves 0.6-0.9s for translate/opacity/filter. Scroll: reading-line highlight and edge blur changed with scroll; chapter pill label updates.
- Mobile: same column at 21px type, 358px h1 width, images 315px wide. Chapter pill persists ("Early life").
- Not observed: how the island opens (click), the letter intro frame by frame, hover states.

## 2. grok.com/data/the-asymmetry-of-token-consumption (data essay)

- Typography: proprietary variable font "xVf" (200-800) for text, `cursorDisplay` for display, Geist Mono available. h1 52px / 54.6px / 525 / -0.52px; h2 24px / 28.8px / 525 / -0.12px (margin 48px top, 24px bottom); body 16px / 24px / 400; captions and chart notes 13px / 21px at 55% opacity ink. Nonstandard weight 525 gives a "medium-light" look.
- Colour: warm off-white `rgb(248,248,246)` page, near-black ink `rgb(10,10,10)`. Charts sit in white-ish rounded cards with 1px hairline. Chart palette is tan/brown (compiled), teal (interpreted), periwinkle (markup). The page defines a brand palette of browns and reds as CSS variables (brown-100 to 700, red-100 to 600) but the page itself uses almost none of it.
- Grid: article container max 1200px; text column 720-832px; charts are full container width (about 816px wide cards at 1440, x=312-1128), slightly wider than the 720px text column (x=360). Caption text left edge lines up with the card edge.
- Imagery: no photos; interactive SVG-style charts (about 1,125 DOM nodes, 128 with transforms). Card radius about 28px, hairline border.
- Navigation and footer: fixed top header (56px, hairline bottom, logo left, centred links Products/Business/Developer/Resources/Pricing, right "Contact Sales" and black pill "Try Grok"). Footer is a call-to-action block ("Building with Grok? ...") then link columns. A OneTrust cookie banner overlays bottom-right and bleeds into every screenshot; that is not part of the design.
- Motion: only 0.15-0.3s colour/opacity transitions on controls. Charts did not visibly animate between frames in headless capture (could not tell if they animate on entering view).
- Mobile: h1 36px, body 16px, 342px column, no horizontal overflow.

## 3. grok.com/news/grok-business (product announcement)

- Typography and colour identical system to #2: xVf, h1 52px, h2 24px, plus h3 20px / 28px / 525. Same off-white and ink.
- Grid: 1200px article, 720px text column, media at 814x519 (x=312-1128) with 16px radius, `object-fit: contain`; captions 13px under media; two-up card pairs 362x331 elsewhere.
- Imagery: videos and product UI screenshots in rounded cards, each with a one-line caption. A tab strip (Usage insights / Unified billing / User management) switches the media in one slot.
- Navigation/footer: same header; a bottom floating pill CTA ("Supercharge your team with frontier AI" + "Show plans") fixed at the bottom centre. Footer same CTA block.
- Motion: tabs and floating CTA; video players with play controls (media did not load in headless, frames show grey placeholders). 30 elements held opacity 0 after the full scroll, so some reveals are triggered by something other than a plain scroll (video start, tabs).
- Mobile: media 340x217, single column, h1 36px.

## 4. designsystems.surf/articles/ai-guess-zones-design-system (article, Framer site)

- Typography: Inter Display for headings (h1 40px / 48px / 500 / -1.2px; h2 32px / 38.4px / 500 / -0.64px; h3 24px / 36px / 500), Inter for body and nav (16px / 24px / 500 / -0.32px for links), IBM Plex Mono 12px / 18px uppercase at 60% black for labels. Article body reads at about 20px per the screenshot (Inter, line height about 30px).
- Colour: pure white, black text at 80-100%; no accent colour. Product thumbnails carry the colour.
- Grid: single article column 620px wide centred (x=410-1030) with wider media at 960x540 (16px radius, `cover`). Images are framed on a very light card with a hairline.
- Imagery: 18 images; hero 960x540; avatar 44px round; related-article thumbs 40px with 8px radius.
- Navigation and footer: fixed top bar 68px with hairline: logo, Libraries/Resources/Products/Pricing, right-aligned search pill and "Log in" pill. Footer is one dense row of social and legal links plus credit. A custom cookie dialog overlays the screenshots.
- Motion: none detected in CSS (no transitions or animations found); Framer handles any appear effects by JS and none were visible. Treat as static reading.
- Mobile: h1 28px / 33.6px, 346px column, media 346x195.

## 5. tutundzhian.com (designer portfolio, tiny)

- Typography: Inter 15px / 22px / weight 500 for everything; nav 13px. No scale at all; hierarchy by colour: black lead line ("Dear User,"), muted grey #a9a9a9 for the rest, black underlined links ("December").
- Colour: white, black, one grey (#a9a9a9), light card fill #f7f7f7, nav pill #f8f8f8. Project cards have no text overlay on the image; the image is the product (an object centred on a pale card).
- Grid: text column 360px starting at `max(26px, 50% - 180px)`. Project cards are 420x460, radius 26px, 20px gap. Desktop shows a horizontal row that runs off-screen right (a drag/scroll carousel); mobile shows 300x360 cards stacked. Whole page is 1,761px tall at desktop.
- Imagery: image-on-tinted-card, generous empty padding, no captions; each card has a title and year in the footer text ("2024-2026").
- Navigation and footer: tiny floating pill at top centre with two icon tabs (work, about), `--shadow-nav` soft. The second tab shows a contact block: email, location (Hamburg), links to LinkedIn, Behance, X. No traditional footer.
- Motion: clicking a card (tested) expanded it into a centred focus view (about 420x460 card centred with the page chrome muted) via `opacity, transform 0.65s cubic-bezier(.25,.46,.45,.94)`. Variables `--hero-padding-top: 226px`, `--hero-section-gap: 160px`, `--modal-*` define the open state. Nothing else animated on scroll.
- Mobile: single column, 15px type, 1675px page.

## 6. molly.studio (studio announcement; the voice and style the owner likes)

- Typography: Inter Variable. h1 40px / 42px / 400 / -0.25px (28px / 32px on mobile), centred, two lines. Date line 17px grey `#73808C`. Body 18px / 26.1px / 400 in `#595959`; card titles 18px black, card descriptions 18px grey. Light weight throughout (no bold apart from emphasis).
- Colour: white with a soft pastel radial gradient behind the hero (very pale lilac, deepening to pink further down) and gentle theme transitions (`--theme-change-speed: .3s`). Greys: #F3F3F3, #F7F7F7, #BABFC5, #73808C, #595959, #111. Project cards use their own brand colour: black (Collins), pink (WePresent), pale lilac (Primal with a drawn mammoth), orange/blue abstract art (essays). Blue accent (#19A0FC) defined, not seen.
- Grid: `--page-padding: 32px`; narrow text column about 450px (x=495-945 at 1440, so 450px wide); media rows are wider (x=380 onward, 332px-wide cards) and run off the right edge as drag/scroll rows with 16-24px radius. Vertical rhythm from a 8/16/24/32/48/64/96/128 scale; text blocks are separated from media rows by roughly 100-200px.
- Imagery: no `<img>` (0 found): cards are CSS or canvas or background media. Photographs of studio events appear in an irregular row of mixed sizes (portrait, small, wide) with rounded corners and no captions; project cards carry title and one-line description beneath.
- Navigation/footer: none visible in the page. Logo mark "M" centred at the very end, and an overlay with a dimmer and close buttons exists in the DOM (see gaps).
- Motion (from CSS): three spring easings (`--spring-elegant-easing`, `--spring-bouyant` with overshoot to 1.23 in 0.65s, light spring), `--overlay-speed: .65s`, clip-path and transform transitions, opacity 0.5-0.6s, filter blur on 0.65-0.9s. 51 elements carried transforms after load.
- Writing voice (reading the text): first person plural, past tense, plain words, short declaratives with a dry aside in brackets ("The second one (mostly) worked out."). Specific numbers instead of adjectives ("over 28 brands", "half of our projects", "hundreds of people"). Numbered principles of two lines. Names the people, signs off with "Marvin and Jaytel". Project blurbs are one sentence, start with a verb or "A new ..." and name the collaborator ("in collaboration with Antinomy"). Essay cards say "Written by <name>". No superlatives except one honest one ("the best work of our careers"). One idea per paragraph, three to five sentences.
- Visual style: almost no ornament. Centred title, date, then long stretches of grey text, with colour coming only from the work shown. Large radius cards in horizontal rows; white space does the pacing. Mobile: same text at 17-18px, cards about 283px wide with the next card peeking in on the right as the cue to drag.

## Shared traits

- One typeface family per site (Geist, xVf, Inter, Inter) used at one or two weights; sans-serif everywhere, no serif. Letter-spacing tightened on headings (-0.25 to -1.2px).
- Body text 15-24px with line-height 1.4-1.5; text columns 360-720px; headings are small (h1 52px at most; three sites keep h1 at 40px or below). Scale is flat; hierarchy through grey vs black.
- White or off-white backgrounds, near-black ink, one or no accent colour; imagery brings the colour. Light theme on all six.
- Rounded media: 16px (felix, grok, designsystems), 26px (tutundzhian), 16-24px (molly). Media often 1.3-1.5x wider than the text column.
- Minimal chrome: floating pill nav (felix chapter pill, tutundzhian icon pill) or a hairline top bar (grok, designsystems); footers are thin or absent.
- Motion is spring or cubic-bezier ease-out, 0.3-0.9s, applied to opacity/translate/blur only. No parallax or heavy scroll-jacking found.
- Mobile keeps the same layout as a single column with type reduced about 10-30%; nothing horizontally overflows.

## Real differences

- Narrative vs product: felix and molly are voice-led (one story, chapter labels or short paragraphs); grok and designsystems are information-led with charts or product media; tutundzhian is almost purely a gallery with a three-line bio.
- Chrome: tutundzhian's two-icon pill, felix's chapter-progress pill, grok/designsystems conventional full-width bars, molly none.
- Layout: felix and grok/designsystems read vertically; tutundzhian and molly use horizontal drag rows for the work (relevant to the owner's "horizontal drag where it earns it" note).
- Emphasis: felix highlights one paragraph at a time with a reading line; the rest set a uniform tone.
- Image framing: tutundzhian sets an object on a tinted card with large padding; molly fills cards with their own colour; grok/designsystems place screenshots in hairline cards.
- Density: molly and tutundzhian are airy with 100-200px vertical gaps; designsystems and grok are tighter with 24-48px.
- Colour use: grok's warm off-white vs everyone else's pure white; molly alone has a soft gradient wash.

## Gaps and what I could not observe

- Real-time motion: no video was captured; entrance choreography (felix letter intro, molly spring cards, tutundzhian expand) is read from CSS timing, not watched. A headed screen recording would settle exact feel.
- molly.studio: the full-page screenshot (`molly-1440-full.png`) shows a white empty rounded panel overlapping the first paragraphs at about y=1000-1850; this is the page's overlay or modal element in a half-initialised state in headless mode and is not real design. Its text content is intact in the DOM. The 8 project cards load images lazily in a way the capture did not reveal (0 `<img>` elements), and I did not open any card or the overlay.
- Grok pages: videos and some media did not load; a cookie banner covers the bottom-right of screenshots; I did not check chart entrance animation.
- designsystems.surf: Framer sites animate with JS; none seen, but absence of CSS motion is not proof of none. Cookie dialog overlays screenshots.
- Hover, focus and cursor states were not tested on any site; dark mode and `prefers-reduced-motion` were not tested.
- Fonts: grok's "xVf" and "cursorDisplay" are proprietary and not reproducible; Geist and Inter are open and free (Geist is open-source on GitHub; Inter is an open-source font).
- Computed values were read at one scroll stop for 1440 and 390; intermediate breakpoints (molly: 752 and 1145px) were not captured.
