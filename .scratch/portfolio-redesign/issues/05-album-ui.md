Label: wayfinder:prototype
Status: resolved
Blocked by: 02, 04

# Album index and album viewer UI

## Question

How does the photography route look and feel: an index of album covers, then a full-size album view, then a single-photo viewer? Prototype the index and one album in the worktree, and decide layout, transitions and whether horizontal drag has a place.

## Answer

Resolved with the owner. Prototype committed locally (not pushed) on branch `prototype/album-ui-05` of the `nishanthprajith-redesign` worktree, commit 7852bdd. Screenshots: `research/prototype-05/final-*.png` (the many earlier `r*-` sheets show the rejected options).

**Decision: the "Gallery" presentation, on the main page, with no separate photography route.**

- **Index.** In the "The camera" chapter, one album hangs at a time, centred, at its own photo's aspect ratio (capped near half the screen height) with a soft blue shadow and lots of white space. Under it: album name, then "Month Year, N photos" in grey. Under that, a quiet text index of album names with ← → arrows; the current name is ink, the rest pale. The index wraps onto more lines, so it scales to many albums (tested with 15). Switching album is a short fade-up.
- **Opening an album.** Clicking the cover opens a full-screen sheet over the main page (the route stays `/`). Photos are laid out in justified rows at their real aspect ratios, nothing cropped. Close button or Esc.
- **Single photo.** Click a photo to open the viewer: full-size photo, ←/→ buttons and keys, Esc, caption of place and month, camera settings only here, and "n / total".
- **State** lives in the URL query (`?album=<key>&photo=<n>`), so back button and deep links work.
- **Horizontal drag:** not used in the photography UI. It stays only where it earns it elsewhere (e.g. the projects row).
- **This overrides** the earlier decision that photography gets its own route; the owner said the album UI should connect with the main page and not need another route or section. The "See all albums" link and `/photography` are dropped.

**Rejected after trying** (all prototyped, owner disliked or preferred Gallery): stacked cover-art cards with masonry, horizontal film row, index list with square grid, an Instagram-style cover grid (daiki.shino reference, which could not be fetched without login, so a screenshot via Playwright was used), a literal building facade, an architecture-inspired plan grid, sticker-on-photo and icon-tile covers, passport, boarding passes, departure board, film strip, polaroids, postcards, map, sticker sheet, slide mounts, viewfinder, card catalogue, and site-native reskins of tickets and flip effects (stub rows, ticket stickers, photo tickets, flip rows, scramble index, flip photo). The owner said the airport theme would conflict with the rest of the site; the airport styles are therefore also out.

**Carry into the brief / not decided here:**
- Photo order is just code order; real curation is the owner's job.
- Cover pick per album is still the ticket 04 random placeholder.
- The owner's ornate script lettering from `image1.png` is not used in Gallery; it can return later if covers get lettering.
- Not tested: touch swipe in the viewer, preloading neighbours (full-size images are about 6240px wide), drag, transitions beyond a fade, `prefers-reduced-motion`, keyboard focus order, screen-reader labels beyond the cover link.
- Photo loading and performance, accessibility and hosting stay in the map's fog.
