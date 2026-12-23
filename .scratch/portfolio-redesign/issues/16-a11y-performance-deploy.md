Label: implementation
Status: resolved
Blocked by: 13, 14, 15

# Accessibility, photo loading, deploy check

## What to build

The quality floor, checked end to end.

## Acceptance criteria

- [x] Sheets and viewer: dialogs with names, focus trapped and returned; chapter pill keyboard operable; reduced motion verified.
- [x] Text contrast meets WCAG AA except the intentional unread grey; document where it does not.
- [x] Grid, cover and index load thumbnails only; full-size only in the viewer; no layout shift (fixed aspect ratios, lazy loading).
- [x] The existing photo prune and verify deploy scripts still pass with the new covers and thumbnails; the build and deploy preflight succeed.
- [x] /curiosity still works and its existing test passes.
- [x] Manual Playwright pass at 1440 and 390 widths on the main page, an album sheet, the viewer and a long project sheet (the wildfire one); findings recorded.

## Context pointers

Spec: Implementation Decisions (Accessibility, Performance and hosting), Further Notes (known gaps).
Spec: `../spec.md`. Brief: `../brief.md`.
