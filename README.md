# SocialMetrics Marketing Site

This project is a production-ready Next.js App Router marketing website for SocialMetrics, positioned as an AI-native social operations and revenue intelligence platform.

## Design rationale

- The site prioritizes immediate clarity: the hero explains analytics, operations, and revenue attribution in the first viewport.
- Visual language is premium and controlled: dark-light balance, layered surfaces, restrained gradients, soft glass, and strong contrast instead of generic startup gloss.
- The layout rhythm alternates dense product proof with cleaner reading sections to keep long-form pages scannable and conversion-oriented.
- Product mockups are intentionally abstracted into reusable UI compositions so the site looks polished now and can be swapped later with real screenshots.

## Suggested brand palette

- `Midnight`: `#060A14`
- `Deep Navy`: `#08101F`
- `Slate Mist`: `#94A3B8`
- `Cloud White`: `#F8FAFC`
- `Signal Green`: `#7CF29B`
- `Insight Blue`: `#38BDF8`
- `Attribution Violet`: `#8B5CF6`

## Suggested type scale

- Display: `56/64`, `64/72`
- H1/H2: `40/48`, `48/56`
- H3: `24/32`
- Body large: `18/32`
- Body: `16/28`
- Small UI copy: `14/20`

## Suggested illustration / dashboard style

- Use editorial-grade product compositions with layered cards, chart bars, KPI tiles, campaign rows, and AI insight callouts.
- Favor abstract UI scenes over cartoon illustrations.
- Use gradients as lighting accents, not as backgrounds for full sections.

## Best sections for future CMS integration

- `/resources`: post cards and category filters map cleanly to a CMS collection.
- `/customers`: testimonials and case studies can move to structured content models.
- `/compare`: competitor cards and comparison sections can be generated from data.
- `/home`: logos, testimonials, FAQs, and pricing teaser are already modular.

## Extensibility notes

- Shared content lives in `src/lib/site.tsx` and can be replaced with CMS-backed queries later.
- Reusable presentation components live in `src/components/marketing` and `src/components/ui`.
- Metadata generation is centralized through `createMetadata`, making SEO easy to scale.
