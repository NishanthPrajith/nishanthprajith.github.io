Label: implementation
Status: resolved
Blocked by: 10

# Sheet primitive: dialog, focus, query state

## What to build

One shared full-screen sheet used by albums and projects, plus the query-string state that drives it.

## Acceptance criteria

- [x] A sheet renders as a portal over the page, locks body scroll, and is a dialog with an accessible name.
- [x] Opens and closes from URL query parameters on the hash route; the back button closes it; the page underneath keeps its scroll position.
- [x] Focus is trapped inside while open; Esc and a Close button close it; focus returns to the element that opened it.
- [x] Shared open motion: 0.35s fade with a small rise, plain fade on close; reduced motion keeps the fade only.
- [x] Tests at the seam: open via URL, Esc closes, Close closes, focus returns, the dialog has a name.

## Context pointers

Spec: Implementation Decisions (Shape, Motion, Accessibility). Prototype reference: branches prototype/album-ui-05 (album sheet) and prototype/project-sheet-06.
Spec: `../spec.md`. Brief: `../brief.md`.
