# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Inferred from the site and the calculator brief: people planning a painting job with Selecto Paints — homeowners and painters — who need a litre estimate before they buy. They are on the public website, usually at a desk or on a phone, with a wall area in mind.

## Product Purpose

Selecto Paints is a paint brand site (positioned on the site as premium quality paints, transforming spaces since 1985). The Paint Calculator at `/calculator` turns a chosen finish, a wall area in square metres, and a number of coats into an approximate litre range. Success is a readable estimate the visitor can use to buy the right amount, with the published coverage range left intact.

## Positioning

The estimate is not a single litre figure. Each finish has its own coverage band, and the calculator reports the low and high litres for that band so texture and application can sit inside the range. Inferred: that range, tied to named Selecto finishes, is the mechanism a generic area-times-coats widget does not copy.

## Operating Context

The calculator is one route inside the existing Selecto site, under the shared header and footer. The visitor picks one of six finishes, enters area and coats, and reads what the estimate includes: where the finish is used, coverage per litre, what to measure, the usual coat count, and how rough or new walls affect the range.

## Capabilities and Constraints

Confirmed finishes and ids: Wall Emulsion (`wallemulsion`, 12–13 m²/L, everyday interior walls), Weather Proof (`weatherproof`, 13–15, exterior walls and weather), Synthetic Enamel (`syntheticenamel`, 14–17, wood, metal, and trim), Red Oxide Primer (`redoxideprimer`, 12–18, a first coat on metal), Stain Guard (`stainguard`, 10–13, walls that need easy cleaning), Wall Filling (`wallfilling`, 4–5, smoothing the surface first).

Formula, unchanged: least litres = (area / high coverage) × coats; most litres = (area / low coverage) × coats; shown to two decimal places.

Validation messages, unchanged: "Choose a paint, then enter the area and number of coats."; "Enter an area greater than zero."; "Choose a paint from the list."

Success copy shape, unchanged: "{least} – {most} litres for {area} m² and {coats} coat(s)."

Supporting copy, unchanged: the selected-finish sentence, the empty-state sentence, and the three guidance lines about measuring paintable area, two coats, and rough or new walls.

Do not change backend, API, routing, or unrelated pages. React, TypeScript, and the project's Tailwind setup stay. This record's visual palette notes are the visitor's binding brief for the calculator only; they are not a site-wide rebrand.

## Brand Commitments

Name: Selecto Paints. The calculator page must keep the six product names, descriptions, ids, and coverage figures above.

Binding visual brief for this page only, in the requester's words: "Premium Architectural Minimalism + Sophisticated Glassmorphism." Warm ivory ground; stone, warm grey, and beige surfaces; deep charcoal type; muted navy or deep slate for selected controls; very subtle champagne gold or brushed bronze accents. No bright blue-purple-pink gradients, pastel fields, rainbow swatches, or decorative colour blobs. Glass is for the calculator, the finish selection, and the supporting notes. Motion stays quiet and respects reduced motion.

## Evidence on Hand

Working calculator in `src/components/PaintCalculator.tsx`, route `/calculator` via `src/pages/CalculatePaintSeparate.tsx`. Shared chrome: `src/components/Header.tsx`, `src/components/Footer.tsx`. Logo assets exist. No testimonials, prices, or lab coverage data beyond the six bands above. Do not invent customers, prices, or performance claims.

## Product Principles

- The litre range is the product; presentation never replaces the formula.
- Say what was measured: finish, area, coats, and the coverage band.
- Trust comes from precise copy and stable validation, not from decoration.
- The rest of the site stays as it is; this page can look different without rewriting it.
- Every stated coverage figure and guidance line stays accurate.
