Label: wayfinder:prototype
Status: resolved
Blocked by: 01

# Visual language: theme, type and colour

## Question

Which look is this site: light or dark, which type pairing (keep Marcellus/DM Sans/DM Mono or change), what palette, what column width and spacing rhythm? Prototype a light and a dark version of one main-page chapter in the worktree, using the teardown, and decide by looking.

## Progress (ticket still claimed, waiting on the owner's verdict)

Prototype lives in the worktree `../nishanthprajith-redesign` (branch `redesign`, uncommitted): `src/pages/main/prototype-opening/`, hooked into `src/pages/main/main.tsx` behind `?variant=`. Run `npm start` there (port 3100 was used). The app uses a hash router, so the URL is `http://localhost:3100/#/?variant=A` (A to D; arrow keys also switch). Variants:

- A: light, Marcellus + DM Sans, letter column, no photo.
- B: dark, same structure as A.
- C: light, Inter only, full-bleed photo under the headline.
- D: dark, Spectral italic headline, photo in a wide rounded frame.

Each variant also shows a role line, a one-line letter (A and B), "What I do now", a drag row of all 7 projects, and "How I got here" with the education line. Screenshots at 1440 and 390 widths are in `research/prototype-02/`. The photo is a placeholder (scotland-10). The letter line and chapter text are placeholder wording.

Known prototype rough edges, not design decisions: dark-theme body text is dim, the first project card sits flush left on desktop, and the switcher wraps on phones.

## Progress 2 (owner feedback)

The owner likes variant A but finds it weak next to molly.studio and felixhaas.io, and named the missing ingredient: those sites use the **full available height**. The reference screenshots confirm it: felixhaas.io's first screen is one centred line in the whole viewport, molly.studio's is one centred headline over a soft gradient, and tutundzhian.com composes its first screen to the viewport.

Added E (A, full-height screens, light) and F (dark): every chapter is a 100svh screen with one idea; a huge centred headline over a soft gradient wash; a floating chapter pill (Hello, What I do now, Things I've built, How I got here, The camera, Now); scroll reveals with blur; the career story as dated lines that light up as they cross the reading line; a project row sized by viewport height; a 4-photo strip; a centred sign-off. Screenshots per screen: `research/prototype-02/{E,F}-desk-s1..s6.png` and `E-phone-s1..s6.png`.

Decision still open: theme (E or F), final type (Marcellus + DM Sans is what E/F use), and how far to take the Haas-style devices (chapter pill, reading-line highlight).

## Progress 3 (owner rejected E and F)

The owner disliked both E and F and asked for "more like molly, with flex style" (read as: showy, confident details). Added variant G, built on molly.studio's measured structure: Inter 400, centred headline over a pastel gradient, a 560px plain-text column, wide drag rows running off the right edge with large-radius cards (title plus one line beneath), an uneven photo row, spring easing, a single "N" mark at the end. The "flex" parts: the gradient wash drifts from lilac through pink to peach as you scroll, cards lift on hover with spring easing and a coloured shadow, and content blurs up on entry. Screenshots: `research/prototype-02/G-desk-s1..s6.png`, `G-phone-s1..s6.png`. Placeholder wording the owner must check: "mostly while travelling" (invented), the AI-native sentence.

## Progress 4 (owner: "I meant Felix Haas", wants a new design language and layout)

Variant H, "letter + stage". Design plan, checked against generic defaults and revised (dropped: uppercase kickers, arrow links, dot-separated meta, card grids, fixed accent; replaced inline images with a stage):
- Concept: the whole site is one letter. The reading line from felixhaas.io (active paragraph in ink, the rest grey) drives a sticky **stage** on the right that shows what the active paragraph is about: the role, a project, a school, an album cover, London. On phones the stage is a strip fixed at the bottom.
- Colour: cool paper #f6f7f5, ink #15181b, grey #8b9195. The one accent is borrowed from the stage artifact (car app red, wildfire amber, curve-fit blue, CCNY purple, Scotland brown...) and colours the reading dot and the links.
- Type: one family, Newsreader, hierarchy by ink against grey only, no headings. The opening headline resolves word by word, the single orchestrated motion.
- Photography: the place names inside the camera paragraph are selectable and swap the stage to that album's cover, caption and month.
- Chapter name sits vertically beside the reading dot.
Screenshots: `research/prototype-02/H-desk-s0..s8.png`, `H-desk-s7-scotland.png`, `H-phone-s0..s8.png`. All wording is placeholder (the "Day to day..." paragraph and "Pick one." are mine); album covers are the random placeholders from ticket 04.


## Answer

Verdict from the owner after seven rounds of prototypes: "I like this very much. We can improve more later." Prototype code is on the local throwaway branch `prototype/visual-language-02` in the worktree (not pushed). Screenshots are in `research/prototype-02/G4/`.

**Theme and colour.** Light. White page. Ink `#111`, grey `#73808c`, paragraphs not yet read `#aeb6bd`. One accent, the electric blue already used in the current site's intro gradient (`#0d1eff`), for the reading dot, progress ring and stickers' shadow. A blue glow anchored to the bottom edge of the viewport, fixed (the earlier scroll-drifting version looked wrong). No dark theme.

**Type.** Inter, weight 500 throughout (the owner liked Felix Haas's weight). Body about 23px, column 580px, centred. Headline up to about 86px, balanced across two lines. Hierarchy by ink against grey, not by size. Fraunces black italic only for album cover lettering.

**Structure and mechanics.**
- Word-by-word headline on a blank screen; six stickers (F1 car, camera, football, code, pen nib, paper plane) pop in around it, drawn as SVG with a white die-cut edge and a blue-tinted shadow, bobbing slowly, growing on hover.
- Felix Haas reading line at 40vh: the paragraph or stop nearest it turns to ink, the rest stay grey; a small blue dot marks the line.
- A glass chapter pill at the bottom shows the current chapter and a progress ring; click for the list.
- No dividers or cards. Sections are separated by spacing and a small grey label.
- Projects as plain title rows; hovering one slides its image into the right margin. Below 1100px the rows show their description instead.
- "How I got here" is four stops (India, New York, McKinsey, London) in the paragraph type scale with the reading line, no timeline graphics.
- "What I care about": coding, F1, football, photography, design as inline words that reveal a small artefact on hover.
- Three live clocks (India, New York, London) and a time-aware greeting at the top of the letter.
- Photography as a drag row of album covers: a photo with "The beauty of / CITY" lettering and a caption (month, photo count), from the owner's reference `image1.png`.
- The site's own logo ends the page, centred.

**Story facts the owner corrected** (use these, not earlier drafts): moved from India to New York, then London.

**Known gaps, deliberately left for later:** all sentences except the headline and the facts above are placeholder wording; cover lettering font is a stand-in for the owner's ornate script; stickers hide partly below 700px and are not tested on touch; McKinsey's location in Feb 2023 is unknown; pill covers the bottom of text; phone widths other than 390px not checked; motion never viewed in real time.
