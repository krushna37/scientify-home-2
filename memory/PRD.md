# Scientify Orgichem – Homepage PRD

## Original problem statement
Build the Scientify Orgichem homepage from supplied 1920×1080 references, pixel-accurate, Almarai font, brand green #1b4910, static hero (60px extra-bold three-line H1), button hover animation from the supplied video (mint default → deep green, animated text, leaf particles, smooth return), responsive, no redesign. Sections are supplied one by one:
2. Partner section – deep green background, white curved SVG ribbon with moving curved text ("MADE FOR YOUR SUCCESS", "FROM IDEA TO INNOVATION"), centred heading/subtitle/paragraph.
3. "Our Manufacturing Services" – 3 cards, image covers card and slides down on hover to reveal text; tap to reveal on touch.
4. "Explore Our Product Categories" – 8 categories in a scroll-pinned sticky section, image + number + title + description + CTA change together, background alternates #FEFDFE / #1B4910, released after the 8th; natural scrolling on mobile.

## Architecture
React (CRA) frontend only. Components in `frontend/src/components/site/`: Header, Hero, HeroBackground, BloomButton (hover animation), PartnerSection, ServicesSection, CategoriesSection. Styles in `App.css`. Desktop (≥1280) scales from the 1920 reference via `--u`; categories use `--pu` (width + height fit). Assets in `public/assets/`.

## Implemented (2026-12-09)
- Header (logo as in design, 6 placeholder nav pills, mobile menu) + static hero
- BloomButton hover animation on all buttons (mint/dark/light variants)
- Partner ribbon section with continuous curved text marquee (scroll speeds it up)
- Services cards with hover/tap reveal
- Categories scroll-pinned section (desktop/tablet), stacked list on mobile
- Section 5 Manufacturing Approach: rebuilt SVG Bezier route from the reference, scroll-drawn while pinned (camera pans with the draw head), steps reveal as the line reaches each icon, reverses on scroll-up, releases after step 6; mobile uses a winding route drawn by natural scroll
- Section 6 Formulation, Quality & Packaging with 3 link buttons (same hover animation)
- Section 7 Who We Work With: 4 stacked cards, up/down arrows, looping
- Section 8 FAQ: 8 questions, first open, one-at-a-time accordion, plus/minus, number badge

## Backlog
- P0: Remaining homepage sections (designs to be supplied)
- P1: Connect nav links/CTAs to real pages
- P1: Confirm duplicated category descriptions (Grooming/Professional use Sun Care text; Baby/Collections use Colour text)
- P1: Approach section subtitle "A Clear Process From Enquiry To Dispatch" read from the reference image; step 3 text duplicates step 2 as supplied
- P2: SEO meta / sitemap

## 2026-12-10 — 25 Category Pages (/products/:slug)
- CategoryHero: full-bleed per-category image (/assets/category-heroes/<slug>.webp, wave baked in), Skin Care master layout; skincare/hand-care image swap fixed; skincare transparent right strip cropped; colour-cosmetics truncated PNG replaced.
- CategoryFeatures: shared "Skincare Formulation, Quality & Innovation" section (brush stroke, 5 icon columns) on all 25 pages.
- CategoryStory: green block + 850x560 image + category-specific paragraph (categoryStories.js, /assets/category-story/<slug>.webp).
- SiteFooter (homepage footer) reused on all category pages.
- Tested: iteration_1 all pass.
## Backlog
- Further category page sections as user supplies references.
