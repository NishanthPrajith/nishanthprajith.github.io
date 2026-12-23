Label: implementation
Status: resolved
Blocked by: none

# Foundations: tokens, type, motion base, test harness

## What to build

Build the base everything else sits on, on the main route.

## Acceptance criteria

- [x] Design tokens as CSS variables: ink #111, grey #73808c, unread #aeb6bd, accent #0d1eff; Inter 500 loaded; body about 23px, 580px column; rounded media 14 to 16px.
- [x] Fixed blue glow along the bottom viewport edge.
- [x] Shared reveal recipe usable by any block: fade plus 12px rise, 0.6s ease-out, once at about 15% in view, siblings staggered 60ms, no blur.
- [x] prefers-reduced-motion base: movement removed, opacity changes kept.
- [x] Test harness for the single seam: a helper that renders the main page at a given URL (memory or hash history) with Testing Library and jest-dom, plus one smoke test that the page renders at /.
- [x] The old /photography route and bottom-sheet viewer are not removed here; the tickets that replace them remove them.

## Context pointers

Spec: Implementation Decisions (visual tokens, motion), Testing Decisions. Brief sections 3 and 6.
Spec: `../spec.md`. Brief: `../brief.md`.
