# TODO: Bukangliwayway Baptist Church Website

Blueprint and implementation checklist based on [docs/bukangliwayway_baptist_church_website_handoff_spec.md](docs/bukangliwayway_baptist_church_website_handoff_spec.md) and agreed design decisions.

---

## Agreed Architecture & Design Decisions

- **Repo Layout & Tooling:** Vite + React + TypeScript scaffolded directly at the repository root using `npm`, `react-router` (v7, `BrowserRouter`), and `lucide-react` for UI icons.
- **Hosting & SPA Routing:** Targeted for Vercel or Netlify with clean `BrowserRouter` URLs and SPA fallback configs (`vercel.json` and `public/_redirects`).
- **Styling & Theme:** Pure CSS Custom Properties (`src/styles/tokens.css`, `src/styles/global.css`, and component CSS/CSS Modules) with zero CSS framework dependencies. Light theme only for v1, strictly honoring all **Liwayway: New Beginnings** color contrast rules (`Cinzel` headings + `Montserrat` body/UI via Google Fonts).
- **Content Layer:** Static TypeScript data modules (`src/data/churchInfo.ts`, `src/data/messages.ts`, `src/data/resources.ts`) with cleaned-up Linktree titles.
- **Brand Assets:** Custom inline SVG church crest placeholder reflecting the Liwayway symbolism (Praying Hands, Shield, Cross, Sunrise) + matching SVG favicon, designed to be easily swapped when official logo files are supplied.
- **Featured Message Player:** Click-to-load 16:9 thumbnail preview (`maxresdefault.jpg`) with a custom play button that swaps in a privacy-enhanced `youtube-nocookie.com` iframe on click.
- **Unverified Linktree Items (14 items):** Displayed in the archive with a subtle `"Playlist on YouTube"` badge and fallback link to `https://www.youtube.com/@BukangliwaywayBaptistChurchPH/playlists`.
- **Scope & Language:** Strictly 4 routes (`/`, `/messages`, `/resources`, `/about`) with English UI and Tagalog sermon titles.
- **Location & Schedule:** Uses the Katarungan Village address from the spec and marks worship service times as *"To be confirmed"* with a link to the church's Facebook page for weekly updates.

---

## Implementation Checklist

### 1. Project Scaffolding & Deployment Config
- [x] Scaffold Vite + React + TypeScript project at the repository root (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`).
- [x] Install dependencies: `react-router` (v7) and `lucide-react`.
- [x] Load `Cinzel` and `Montserrat` Google Fonts in `index.html` and set page title, meta description, and SVG favicon (`public/favicon.svg`).
- [x] Add SPA fallback routing configs (`vercel.json`, `public/_redirects`, and GitHub Pages `dist/404.html` + `.github/workflows/deploy.yml`) for clean `BrowserRouter` navigation.

### 2. Design System & Brand Tokens
- [x] Create `src/styles/tokens.css` with all 8 Liwayway brand color tokens, typography variables, spacing, radii, and elevation scales.
- [x] Create `src/styles/global.css` with CSS reset, typography hierarchy (`Cinzel` headings, `Montserrat` body/UI), accessible focus-visible outlines, and responsive container utilities.
- [x] Verify strict color contrast rules (no Golden Dawn `#F9C623` body text on light backgrounds; no Warm Flesh `#DFA27A` text; Pre-Dawn Charcoal `#1C1A1F` body text on Early Light `#F7F3EF`).
- [x] Create reusable inline SVG `ChurchCrest` component (Praying Hands, Shield, Cross, Sunrise) with `light` and `dark` variants.

### 3. Structured Data Layer (`src/data/`)
- [x] Create `src/data/churchInfo.ts` (church metadata, Katarungan Village address, placeholder worship schedule, YouTube & Facebook socials, core scripture quotes, logo symbolism breakdown).
- [x] Create `src/data/messages.ts` (`featuredMessage` + full 2025–2026 `mediaArchive` with cleaned titles, categories, years, periods, verified URLs, and `hasVerifiedUrl` flags).
- [x] Create `src/data/resources.ts` (`Statement of Faith`, `Audio Bible`, `Composition Songs - Official Roster`, `Discipleship Group Training Lessons`).

### 4. Core Layout & Reusable Components (`src/components/`)
- [x] `Navbar`: Sticky top bar on `--color-early-light` with `--color-cloud-gray` bottom border, `ChurchCrest` + `Cinzel` brand title, active nav links (`Home`, `Messages & Events`, `Resources`, `About`), and accessible mobile drawer below `768px`.
- [x] `Footer`: `--color-morning-blue` surface, white text, Lamentations 3:22–23 quote, navigation links, and YouTube + Facebook icon links.
- [x] `FeaturedMessageCard`: Click-to-load 16:9 thumbnail preview with custom play button that loads `https://www.youtube-nocookie.com/embed/RIyMZsH2wFA?autoplay=1`, plus scripture (`Marcos 12:30`), speaker (`Pastor Edward Loyola`), and date (`November 1, 2026`).
- [x] `FilterBar`: Keyword search input (by title), Year filter pills (`All`, `2026`, `2025`), and Category filter pills (`All`, `Worship Service`, `Events & Retreats`, `Tithes & Lord's Supper`, `Standalone Message`) with result count and clear-filters action.
- [x] `MediaCard`: Displays title, year/period badge, category pill (`--color-violet-horizon`), and external YouTube link (or subtle `"Playlist on YouTube"` badge + fallback link to `@BukangliwaywayBaptistChurchPH/playlists` when `hasVerifiedUrl` is `false`).
- [x] `ResourceCard`: Displays format badge (`Flipbook`, `Google Drive`, `YouTube Playlist`, `Training Series`), description, and high-contrast external action button (`--color-morning-blue` / `--color-violet-horizon` with `--color-dawn-gold` hover border).

### 5. Pages & Routing (`src/pages/` + `src/App.tsx`)
- [x] Wire up `BrowserRouter` in `src/App.tsx` with shared layout (`Navbar`, `<main>`, `Footer`), scroll-to-top on route change, and fallback route.
- [x] **Home (`/`)**: Morning Sky Blue hero banner with subtle dawn gradient accents (`#6B3CA8` / `#F9C623`), `ChurchCrest`, *"A New Day in Christ"* / *"Resources Library"*, primary CTAs (*Watch Latest Message*, *Explore Resources*), `FeaturedMessageCard` spotlight, and 4-card Quick Access Grid (*Statement of Faith*, *Audio Bible*, *November 2026 Worship Service Messages*, *Composition Songs - Official Roster*).
- [x] **Messages & Events (`/messages`)**: Page header, `FilterBar`, responsive `MediaCard` grid, and empty-state message when no items match filters.
- [x] **Resources (`/resources`)**: Page header and 2-column responsive `ResourceCard` grid.
- [x] **About & Visit (`/about`)**: *Liwayway: New Beginnings* mission, 4-part logo symbolism breakdown, core scripture references, location & *"To be confirmed"* worship schedule with Facebook link, and social channels.

### 6. Verification & Polish
- [x] Run `npm run build` and verify zero TypeScript (`tsc`) or Vite bundling errors.
- [x] Test responsive layouts (mobile `< 768px`, tablet, desktop), mobile drawer keyboard/escape handling, filter/search combinations, and click-to-load YouTube embed.
- [x] Verify all external links use `target="_blank" rel="noopener noreferrer"`.
- [x] Replace inline SVG crest placeholder with official `logo-black-outline.png` / `logo-orange-outline.png` assets and official `favicon.png` / `apple-touch-icon.png`.
- [x] Confirm church street address (`Blk 25 Lot 29 J. Vickers St., Katarungan Village, Muntinlupa City, Philippines`) and Sunday Worship Service time (`Every Sunday, 9:00 AM`).
- [ ] *(Future / Admin Follow-up)* Fill in the 14 pending YouTube playlist URLs (`hasVerifiedUrl: false`).
- [ ] *(Upcoming)* Add the full **Weekly & Monthly Schedule** section to the website:
  - **Weekly Schedule:**
    - Tuesdays, 7:30 PM — Young Pro Fellowship (online)
    - Wednesdays, 6:00 PM — Council Meeting / Bible Study (online)
    - Thursdays, 7:00 PM — Women's & Men's League Fellowship (online)
    - Fridays, 8:00 PM — Youth Fellowship (online)
    - Saturdays, 9:00 AM — Praise Team Rehearsal
    - Saturdays, 2:00 PM — Prayer Meeting
    - Sundays, 9:00 AM — Worship Service
    - After Worship Service, except 1st Sunday — Sunday School
  - **Monthly Schedule:**
    - Every other 3rd Sunday (Alternate Schedule) — Youth & Young Pro Fellowship / Women's League Fellowship
    - Every 4th Sunday — Bible Connect Leaders' Meeting
