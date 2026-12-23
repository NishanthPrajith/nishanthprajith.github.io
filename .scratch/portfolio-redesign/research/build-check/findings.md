# Build check, ticket 16

Playwright pass at 1440 and 390 on: main page, Paris album sheet, viewer, London photo 40, the wildfire project sheet (`?project=california-wildfire-detection`). Screenshots are in this folder and not committed. No horizontal overflow at either width, no console errors, no 4xx responses after the fixes.

## Fixed in this ticket

- Windsor Castle photos pointed at `/photos/windsor-castle/...`, which does not exist; the files are in `/photos/london/`. Nine London photos 404ed (cover thumbs and full size).
- Prune script deleted every photo folder except `british-grand-prix` and `versailles`, so the Paris, London and Scotland covers and grids would 404 in production. Now other albums keep only `thumbs/` (deploy photos 860M -> 888M). Full-size files for those albums are still dropped; the viewer falls back to the thumbnail when the full file is missing.
- "What I care about" artefacts loaded two camera originals (14 to 17 MB each) as CSS backgrounds on page load. Now thumbnails.
- Chapter pill: Esc or choosing a chapter lost focus when the list unmounted. Focus now returns to the toggle. Chapter jump now uses instant scroll under `prefers-reduced-motion`.
- Contrast: `--grey` was `#73808c`, 4.04:1 on white (fails AA for text). Now `#5f6b76`, 5.45:1 on white, 4.78:1 on `#eef0f3`. Inactive album names in the gallery index used `--unread` (2.05:1); they are navigation, so they now use `--grey`.
- Tokens (`--ink`, `--grey`, ...) were scoped to `.page`, but sheets are portalled to `<body>`, so `var(--grey)` and `var(--ink)` in the album sheet and viewer were undefined. Tokens are now on `.page, .sheet`.
- Code blocks (and captions) in project sheets had a 15rem side margin from `App.scss` `.short-display`: the wildfire code block was 100px wide at 1440 and 48px at 390. Reset inside `.ps`.
- `dedent` unused imports made `CI=true react-scripts build` fail on lint; removed.
- `<div>` inside `<p>` warning (design artefact) fixed.

## Contrast (WCAG, computed from tokens)

| Pair | Ratio | Result |
|---|---|---|
| ink `#111` on white | 18.88 | pass |
| grey `#5f6b76` on white | 5.45 | pass AA |
| grey on `#eef0f3` (photo tile bg) | 4.78 | pass AA |
| accent `#0d1eff` on white | 7.93 | pass |
| `#595959` (global `*` colour, project sheet body) on white | 7.00 | pass |
| unread `#aeb6bd` on white | 2.05 | fails, intentional (paragraphs not yet reached by the reading line) |

Still unread-grey: `[data-read]` paragraphs and stops before the reading line passes them. A visitor who never scrolls them to 40vh (or whose reading line is not moved, e.g. a screen magnifier) reads them at 2.05:1. Documented, not changed.

## Not fixed (for the owner)

1. Full-size photos are camera originals, 14 to 17 MB each. The viewer loads the current photo plus previous and next, so about 50 MB per photo opened (seen in Playwright). Generate ~2000px viewer files and point `image` at them; the prune/deploy size would also drop.
2. Missing full-size files (deleted in an earlier commit): `versailles-2` to `-9` and `scotland-1`, `-2`. The viewer now shows the thumbnail (blurry) for those. Restore or regenerate the files.
3. Deployed size is 888M (`build/`: 904M). GitHub Pages recommends under 1 GB; there is little headroom. Also, non-kept albums have no full-size files in production, so the viewer shows 800px thumbnails for Paris, London, Scotland until viewer-sized files are added to the keep list.
4. `og:image` points at `%PUBLIC_URL%/share.jpg`, which does not exist (TODO already in `public/index.html`). No asset invented.
5. Project sheet body font is DM Sans, not Inter: the global `*` rule in `App.scss` sets `font-family` and `color` on every element, and sheets sit outside `.page` where `:where(*) { font-family: inherit }` applies. A scoped reset must exclude code blocks (`DM Mono`/syntax highlighter spans) so it was not done here.
6. An unknown `?project=<id>` opens project 1 rather than no sheet.
7. The wildfire sheet is about 17,000px tall at 1440 and 25,000px at 390: no table of contents (already an open item in the spec).
8. Touch swipe in the viewer is still not implemented.

## Not checked

- `/curiosity` in a browser (its jest test passes).
- Real reduced-motion rendering (emulated media) and screen reader output; tests cover class and behaviour only.
- Stickers on touch, widths other than 1440 and 390.
- `npm run deploy` (not run by instruction); `git lfs pull` not run: photo files in the checkout are real JPEGs and `verify-deploy-photos.sh build` passes.

## Review fixes (branch `review-fixes`)

Fixed: unknown `?project=`, `?album=` and bad `?photo=` now open nothing and drop the param; sticker pop no longer replays on hover (bob moved to the svg); viewer photo scales in (fade only under reduced motion); project sheet body text is Inter 500 (item 5 above); `!important` removed from reduced-motion rules; test cleanups and shared `scrollIntoView` stub; dead carousel, intro, achievements, text-section, video-section code and `data/data.ts` deleted; named constants in `use-reading-line.ts`, `PLACES` objects in `use-clocks.ts`. Items 6 above is fixed. Untouched: prune script, og:image, chapter names, full-size photos, touch swipe.
