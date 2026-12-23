Label: implementation
Status: resolved
Blocked by: 11, 12

# Projects: list and project sheet

## What to build

Replace the project carousel and the bottom-sheet viewer.

## Acceptance criteria

- [x] Things I built shows seven plain title rows from the project data; hover or focus slides a thumbnail into the right margin; below 1100px the row shows its description and an inline thumbnail.
- [x] A row opens the project sheet at ?project=<id>.
- [x] The sheet opens with a big title, one-line description, facts row (GitHub and live-site links; role, stack, year as visible placeholders) and a wide hero image; 'n / 7' and Close at the top.
- [x] Body renders the existing typed blocks (heading, text, image, video, code, table, bar and line charts) in a 580px text column; images, charts, tables and video break out to about 1000px; a run of three or more images becomes a horizontal strip with a visible edge peek.
- [x] Short projects are short; one template for all seven.
- [x] 'Next project' at the bottom opens the next sheet.
- [x] The old bottom-sheet project viewer is removed.
- [x] Tests at the seam: the URL opens the dialog with title, links and Next project; Next project changes the sheet; Esc and Close return focus to the row; thin and rich projects both render.

## Context pointers

Spec: Implementation Decisions (Project sheet, Projects list). Brief section 5. Prototype reference: branch prototype/project-sheet-06. Open: a table of contents for the wildfire sheet.
Spec: `../spec.md`. Brief: `../brief.md`.
