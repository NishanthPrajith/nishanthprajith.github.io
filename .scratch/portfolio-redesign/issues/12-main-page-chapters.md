Label: implementation
Status: resolved
Blocked by: 10

# Main page: chapters, signature headline, reading line, chapter pill

## What to build

The single page told in chapters, without the project and photography contents (later tickets fill those).

## Acceptance criteria

- [x] Seven chapters in order from one list: Hello, What I do now, Things I built, How I got here, What I care about, The camera, Now.
- [x] Headline resolves word by word on a blank screen (the one signature motion); role line; time-aware greeting and live clocks (India, New York, London).
- [x] Six SVG stickers (F1 car, camera, football, code, pen nib, paper plane) pop once and rest, bob on hover only; fewer on narrow screens.
- [x] Reading line at 40vh turns the nearest paragraph or stop to ink, others grey, with a small blue dot; no dividers or cards.
- [x] How I got here as four stops in body type, with education and SkillsUSA in plain sentences.
- [x] What I care about: five inline words that reveal a small artefact on hover, focus or tap.
- [x] Chapter pill at the bottom: current chapter, progress ring, opens a list of the seven chapters that jumps to each; keyboard operable. No top nav, no footer; the site logo closes the page.
- [x] Tests at the seam: the pill lists seven chapters, a jump works, the pill is keyboard operable, clocks and greeting render.
- [x] Copy uses the current prototype wording; the Copy slots ticket replaces it.

## Context pointers

Spec: Solution, Implementation Decisions. Brief sections 2 and 3. Prototype reference: branch prototype/visual-language-02.
Spec: `../spec.md`. Brief: `../brief.md`.
