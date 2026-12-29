# Works asset drop folder

Drop final design exports here. The portfolio will use these paths when you add `image` or `video` fields in `src/data/projects.ts`.

The hero portrait placeholder is `public/images/profile-placeholder.svg`. Replace that file with your portrait (keep the filename, or update the image path in `src/components/hero.tsx`). The current SVG is only a replaceable layout placeholder.

## Recommended filenames

### UI/UX (`/public/works/ui-ux/`)
- `sakunode-cover.webp` (16:10, 1600x1000) — Sakunode product cover / dashboard shot
- `campus-lost-found-cover.webp` (16:10, 1600x1000) — Campus Lost & Found cover
- `pseudonym-cover.webp` (16:10, 1600x1000) — Pseudonym cover
- `datalearners-cover.webp` (16:10, 1600x1000) — datalearners.xxv cover

### Logos (`/public/works/logos/`)
- `scan-pilgan-mark.svg` (1:1, vector) — Scan Pilgan primary mark (preferred)
- `scan-pilgan-mark.png` (1:1, 1024x1024, transparent) — Scan Pilgan PNG fallback
- `scan-pilgan-appicon.png` (1:1, 512x512) — App icon export

### Posters / Event (`/public/works/posters/`)
- `komit-pnl-cover.webp` (4:5, 1080x1350) — KOMIT PNL main feed cover
- `komit-pnl-slide-02.webp` (4:5, 1080x1350) — KOMIT PNL slide
- `cyber-day-2026-poster.webp` (4:5, 1080x1350) — Cyber Day 2026 main poster
- `cyber-day-2026-banner.webp` (16:9, 1920x1080) — Cyber Day banner
- `pom-pnl-2026-poster.webp` (4:5, 1080x1350) — POM PNL 2026 poster
- `pom-pnl-2026-photo-01.webp` (4:5 or 3:2, 1600px wide) — documentation photo
- `mubes-policy-xiv-poster.webp` (4:5, 1080x1350) — Mubes XIV UKM POLICY PNL poster

### Motion (`/public/works/motion/`)
- `sakunode-promo.mp4` (16:9, 1920x1080, H.264, short loop) — Sakunode promo motion
- `sakunode-promo-poster.webp` (16:9, 1600x900) — video poster/thumbnail
- `sakunode-promo-story.mp4` (9:16, 1080x1920, optional) — story format

### Photo / misc (`/public/works/photo/`)
- Use for documentation or photography exports (webp/jpg, 1600px wide)

## How to wire an asset
In `src/data/projects.ts`, add:
- `image: "/works/posters/komit-pnl-cover.webp"` for static covers
- `video: "/works/motion/sakunode-promo.mp4"` for motion (use with a poster image)

Keep filenames lowercase, kebab-case, no spaces.
