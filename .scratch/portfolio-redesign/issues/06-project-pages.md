Label: wayfinder:grilling
Status: resolved
Blocked by: 02

# Project pages: routes and editorial layout

## Question

How does a project page present the typed content blocks (heading, text, image, video, code, table, bar and line charts) in the new visual language? Settle the route shape, the page layout, and how the projects are introduced on the main page. Prototype if the layout cannot be judged by discussion.

## Answer

Settled with the owner. Prototype on local branch `prototype/project-sheet-06` (not pushed); screenshots in `research/prototype-06/`.

- **Not a route.** A project opens as a full-screen sheet over the main page, like the album sheet and like Molly. State is `?project=<id>` (back button and deep links work, hash routing stays). The earlier idea of `#/projects/<id>` pages is dropped.
- **Opening.** Editorial: big title, one-line description, a facts row (links today; role, stack and year are placeholders for the owner), then a wide hero image.
- **Body.** The existing typed content blocks are kept as the "dynamic" system. Text sits in one 580px column; images, charts, tables and video break out to about 1000px; a run of three or more images becomes a horizontal strip. A page is whatever blocks the project has, so thin projects (weather, e-commerce, password reveal) are short and image-led with no separate template.
- **Navigation.** "Next project" at the bottom, Close and Esc at the top. No table of contents decided yet (the wildfire page is long).
- **Main page list.** Text rows (title and one-line description) with a thumbnail peeking beside on hover and inline on phones; each row opens the sheet.
- **Not checked:** charts and tables inside the sheet beyond the wildfire top and mid; the long wildfire page end to end; keyboard focus; the thumbnail on phone (the prototype hides it); strip alignment (it starts flush at the left edge, needs fixing); some inherited paragraph fonts and greys differ from the new language.
