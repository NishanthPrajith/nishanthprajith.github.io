Label: implementation
Status: resolved
Blocked by: 11, 12

# Photography: Gallery, album sheet, viewer

## What to build

Replace the old photo carousel and the /photography route with the Gallery.

## Acceptance criteria

- [x] The camera chapter shows one album at a time centred at its photo's real aspect ratio (height capped near half the viewport), soft blue shadow, name and 'Month Year, N photos', and a wrapping text index with left and right arrows.
- [x] Albums are the five place groups (Paris merging four data files, Versailles, London with Windsor Castle, Scotland, Silverstone); cover, order and dates are placeholders that are easy to change; adding an album is a data change only.
- [x] Clicking the cover opens an album sheet (using the sheet primitive) with justified rows at real ratios using 800px thumbnails.
- [x] Clicking a photo opens the viewer: full-size photo, left and right buttons and keys, Esc steps back one level, place and month caption, camera settings only here, 'n / total'. The viewer preloads only the previous and next photo.
- [x] URL state ?album=<key>&photo=<n>; the back button steps out; deep links open directly.
- [x] Every photo has alt text defaulting to the place name.
- [x] The old /photography route and carousel are removed.
- [x] Tests at the seam: the URL opens sheet and viewer with the right n / total; keys and buttons navigate; Esc steps back; the index switches albums and copes with many; the grid uses thumbnail URLs and the viewer uses full-size URLs; alt text is present.

## Context pointers

Spec: Implementation Decisions (Gallery, Album sheet, Viewer). Brief section 4. Prototype reference: branch prototype/album-ui-05. Unchecked in the prototype: touch swipe, neighbour preloading.
Spec: `../spec.md`. Brief: `../brief.md`.
