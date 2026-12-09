---
version: 1
slug: "src-components-paintcalculator-tsx"
primary_target: "src/components/PaintCalculator.tsx"
related_targets: []
---

# Paint calculator

Scope: the `/calculator` route only. Visitor mode: Operate.

Audience: a homeowner or painter estimating Selecto paint before buying. Job: choose one of six finishes, enter area and coats, read a litre range. Action: Estimate paint. Content: the existing finish names, uses, coverage bands, validation messages, result sentence, and the three guidance lines. Constraints: formula, ids, and copy stay; header, footer, and other routes stay.

Direction: premium architectural minimalism with restrained glass, pinned by the brief. Memorable moment: a bronze dimension line draws under the litre range when a valid estimate appears.

Unresolved: none that block the build. Product facts marked inferred in PRODUCT.md were taken from the site and the requester’s brief because they asked to implement without a separate interview.

## Direction contract

THESIS: A material takeoff for one surface, not a pastel form card. The finish catalog, the measurements, and the litre range are the page; a centered dashboard is refused.

OWN-WORLD: Warm ivory ground, a stone plane behind one frosted work panel and one notes panel, charcoal type, slate filling the selected finish and the action, bronze only on the dimension line. Bodoni Moda for the title and the quantity, Hanken Grotesk for the interface. Fourteen-pixel radii. No coloured swatches.

STORY: The visitor sees which finish they are estimating, enters area and coats, and trusts the band because coverage, measurement, coats, and surface guidance stay on the page. They estimate, then read the range with the finish, area, and coats.

FIRST VIEWPORT: Under the existing header, a left-aligned Bodoni title with the current description beneath it. A short litre note sits to the right of the title, level with it, not above it. Below, one glass panel: six finishes in two columns on the left; area, coats, and Estimate paint stacked on the right, with the readout reserved under the action.

FORM: seed: none (pinned) "Premium Architectural Minimalism + Sophisticated Glassmorphism." Signature interaction: on a valid estimate, the bronze dimension line draws under the litre figures as they settle. Code-led.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
