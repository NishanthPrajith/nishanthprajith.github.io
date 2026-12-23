Label: wayfinder:grilling
Status: resolved
Blocked by: 01, 03

# Motion and storytelling principles

## Question

What does motion do on this site: which scroll reveals, which transitions between routes, what stays still? Settle a small set of principles and a budget, and where horizontal drag earns its place and where it does not.

## Answer

Settled with the owner, all recommendations accepted. No prototype; the owner reviews timings live at the end and any number can change.

1. **One signature moment.** The headline resolving word by word (with blur). Everything else answers a user action or is a quiet scroll reveal. No looping motion.
2. **Stickers.** Pop in once, then rest. Gentle bob on hover only.
3. **Scroll reveals.** One shared recipe: fade plus 12px rise, 0.6s, ease-out, triggered once at about 15% in view, siblings staggered 60ms. No blur (replaces the 30px rise and blur).
4. **Sheets and viewer.** Album sheet, project sheet and photo viewer share one open motion: 0.35s fade with a small rise, plain fade on close. The viewer photo adds a slight scale.
5. **No page transitions.** Nothing is a route; sheets overlay the main page, which stays put and keeps its scroll position.
6. **Horizontal drag.** Photography does not use it. Allowed only for the project image strip and the "How I got here" path if it overflows on phones, always with a visible edge peek.
7. **Accessibility.** `prefers-reduced-motion` removes all movement and keeps opacity changes only. Hover-only effects (thumbnail peek, bob) get a focus or tap equivalent; touch gets no hover effects.
8. **Chapter dot stays**, because it carries meaning (which chapter you are in). No parallax, scroll-jacking or pinned sections.

Not checked: real-time feel of any of this.
