# Project Handoff Specification: Bukangliwayway Baptist Church Website

## 1. Project Overview
* **Organization:** Bukangliwayway Baptist Church (`@BukangliwaywayBaptistChurchPH`)
* **Location Context:** Katarungan Village, Muntinlupa City, Metro Manila, Philippines
* **Objective:** Convert the church's 27-link Linktree (`https://linktr.ee/BukangliwaywayBaptistChurchPH` — *"Resources Library"*) into a modern, responsive, multi-section **React + Vite** web application adhering strictly to the **Liwayway: New Beginnings** Brand Guidelines (as of 11/26/2025).
* **Core UX Goal:** Separate immediate visitor information (featured sermon, quick resources, church identity, service info, social channels) from archival media (2025–2026 quarterly worship playlists, retreats/events, tithes & Lord's Supper messages) using clean navigation, search, and category/year filtering rather than a single long vertical scroll.

---

## 2. Tech Stack & Setup Requirements
* **Framework:** React 18+ with Vite (`npm create vite@latest`)
* **Language:** TypeScript (preferred) or JavaScript
* **Routing:** `react-router-dom` (with SPA fallback routing configured)
* **Styling:** CSS Custom Properties (`tokens.css` + `global.css`) or Tailwind CSS mapped directly to the brand tokens below
* **Fonts:** Google Fonts (`Cinzel` and `Montserrat`) or `@fontsource/cinzel` + `@fontsource/montserrat`

---

## 3. Brand Identity & Design System (`Liwayway: New Beginnings`)

### 3.1 Brand Essence & Scriptural Anchors
* **Theme:** Renewal in Christ — hope, prayer, protection, and guidance (*"God's mercies are new every morning"*).
* **Logo Symbolism:**
  * **Praying Hands:** Dependence on God (1 Timothy 2:8)
  * **Shield:** God's protection (Ephesians 6:16)
  * **Cross:** Centrality of Christ
  * **Sunrise ("Liwayway"):** New beginnings, mercy renewed every morning (Lamentations 3:22–23)

### 3.2 Color Palette & CSS Tokens
Create `src/styles/tokens.css` with these exact hex values and usage rules:

```css
:root {
  /* Core Brand Colors */
  --color-dawn-gold: #F9C623;       /* Cross Yellow / Golden Dawn — Psalm 84:11 */
  --color-morning-blue: #243C96;    /* Shield Blue / Morning Sky Blue — Psalm 36:5 */

  /* Accent Colors */
  --color-violet-horizon: #6B3CA8;  /* Shield Purple Horizon — Exodus 26:1 */
  --color-rose-dawn: #E682A8;       /* Shield Pink Clouds / Rose Dawn Glow — Psalm 30:5 */
  --color-warm-flesh: #DFA27A;      /* Praying Hands / Warm Flesh Tone — 1 Timothy 2:8 */

  /* Neutral Colors */
  --color-early-light: #F7F3EF;     /* Near White (Primary Light Surface) — Genesis 1:3 */
  --color-cloud-gray: #A7A6A8;      /* Mid-tone Neutral (Dividers, strokes, secondary labels) — Exodus 13:21 */
  --color-pre-dawn: #1C1A1F;        /* Pre-Dawn Charcoal (Primary dark text / dark mode base) — John 1:5 */

  /* Typography */
  --font-heading: 'Cinzel', Georgia, serif;
  --font-body: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

#### Strict Color Usage Rules (From Brand Guidelines)
1. **Golden Dawn (`#F9C623`):** Use for logo highlights, key shapes, rays of light, active borders, and minimal text emphasis only. **Never** use as body paragraph text on light backgrounds.
2. **Morning Sky Blue (`#243C96`):** Use for primary headers, hero/panel backgrounds, and structural blocks. Pair with white (`#FFFFFF`) or Early Light (`#F7F3EF`) text for clean readability.
3. **Violet Horizon (`#6B3CA8`):** Use for strong accents, borders, buttons, and headings paired with white.
4. **Rose Dawn Glow (`#E682A8`):** Use for accent lines, subtle dawn gradients, or soft optional headings.
5. **Warm Flesh Tone (`#DFA27A`):** Use only for soft highlights and people-focused visuals. **Do not use for fonts/text.**
6. **Early Light (`#F7F3EF`):** Main page background surface paired with Pre-Dawn Charcoal (`#1C1A1F`) body text.
7. **Cloud Gray (`#A7A6A8`):** Dividers, subtle borders, and secondary metadata labels.
8. **Pre-Dawn Charcoal (`#1C1A1F`):** Main body text and dark-contrast headings instead of pure `#000000`.

### 3.3 Typography Rules
* **Headings (`Cinzel`):** Classical serif conveying reverence and tradition. Use for page titles, section headings, card titles (where appropriate), and scripture references.
* **Body & UI (`Montserrat`):** Clean, modern sans-serif. Use for body copy, navigation links, filter pills, metadata, captions, and buttons.

---

## 4. Recommended Project Structure

```text
bbc-website/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── logo-light.png          # Church crest on light background
│   │   ├── logo-dark.png           # Church crest on dark background
│   │   └── featured-thumb.jpg      # Featured message thumbnail
│   ├── components/
│   │   ├── Navbar.tsx              # Sticky top nav + mobile drawer
│   │   ├── Footer.tsx              # Church info, scripture, YouTube & Facebook links
│   │   ├── FeaturedMessageCard.tsx # Hero/spotlight card for top sermon
│   │   ├── MediaCard.tsx           # Card for playlists, events, and exhortations
│   │   ├── ResourceCard.tsx        # Card for Statement of Faith, Audio Bible, Roster, etc.
│   │   └── FilterBar.tsx           # Search input + Year & Category filter pills
│   ├── data/
│   │   ├── churchInfo.ts           # Church metadata, socials, scripture quotes
│   │   ├── messages.ts             # Structured sermon, event, and communion playlists
│   │   └── resources.ts            # Study guides, flipbooks, audio Bible, song roster
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── MessagesPage.tsx
│   │   ├── ResourcesPage.tsx
│   │   └── AboutPage.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── tsconfig.json
```

---

## 5. Complete Content & Link Inventory (Extracted from Linktree)

> **Important Note for Coding Agent:** In the source Linktree HTML, 13 items had explicit `href` URLs, while 14 items were rendered as client-side `<button>` elements without static `href` attributes in the DOM.
> * Implement all **Verified URLs** as standard semantic `<a href="..." target="_blank" rel="noopener noreferrer">` links (and optional YouTube embeds).
> * For items marked `hasVerifiedUrl: false`, include them in the data layer with `url: null` (or a placeholder `#` / link to the main YouTube channel `https://www.youtube.com/@BukangliwaywayBaptistChurchPH/playlists`) and render a clean `"Playlist Available on YouTube"` fallback or `"Link Pending"` badge until the admin supplies the exact playlist IDs.
> * Clean up minor typos from the Linktree source (e.g., trim trailing space on `"Statement of Faith "` and standardize `"Worship Services Messages"` to `"Worship Service Messages"`).

### 5.1 Church Metadata & Socials (`src/data/churchInfo.ts`)
```ts
export const churchInfo = {
  name: "Bukangliwayway Baptist Church",
  handle: "@BukangliwaywayBaptistChurchPH",
  tagline: "Resources Library",
  brandTheme: "Liwayway: New Beginnings",
  location: "Blk 25 Lot 29 J. Vickers St., Katarungan Village, Muntinlupa City, Philippines", // Verify exact street details with church admin
  socials: [
    {
      platform: "YouTube",
      label: "Bukangliwayway Baptist Church PH",
      url: "https://www.youtube.com/@BukangliwaywayBaptistChurchPH",
    },
    {
      platform: "Facebook",
      label: "Bukangliwayway Baptist Church",
      url: "https://www.facebook.com/BukangliwayBaptistChurch",
    },
  ],
  scriptures: {
    main: {
      verse: "The steadfast love of the LORD never ceases; His mercies never come to an end; they are new every morning.",
      reference: "Lamentations 3:22–23",
    },
    shield: {
      verse: "In all circumstances take up the shield of faith...",
      reference: "Ephesians 6:16",
    },
    dawn: {
      verse: "For the LORD God is a sun and shield...",
      reference: "Psalm 84:11",
    },
    faithfulness: {
      verse: "Your steadfast love, O LORD, extends to the heavens, your faithfulness to the clouds.",
      reference: "Psalm 36:5",
    },
  },
};
```

### 5.2 Featured Message (`src/data/messages.ts`)
```ts
export const featuredMessage = {
  id: "629059731",
  title: "Mabuting Katiwala ng Lakas at Kalusugan",
  scripture: "Marcos 12:30",
  speaker: "Pastor Edward Loyola",
  date: "November 1, 2026",
  youtubeVideoId: "RIyMZsH2wFA",
  url: "https://youtu.be/RIyMZsH2wFA",
  thumbnailUrl: "https://i.ytimg.com/vi/RIyMZsH2wFA/maxresdefault.jpg",
  hasVerifiedUrl: true,
};
```

### 5.3 Messages, Events, Tithes & Lord's Supper Archive (`src/data/messages.ts`)
```ts
export type MessageCategory =
  | "Worship Service"
  | "Events & Retreats"
  | "Tithes & Lord's Supper"
  | "Standalone Message";

export interface MediaItem {
  id: string;
  title: string;
  year: 2025 | 2026;
  period?: string;
  category: MessageCategory;
  url: string | null;
  hasVerifiedUrl: boolean;
  notes?: string;
}

export const mediaArchive: MediaItem[] = [
  // --- 2026 Worship Service Message Videos ---
  {
    id: "629059888",
    title: "November 2026 Worship Service Messages",
    year: 2026,
    period: "November",
    category: "Worship Service",
    url: "https://www.youtube.com/playlist?list=PLKhTUqon7yBc",
    hasVerifiedUrl: true,
  },
  {
    id: "605409073",
    title: "Quarter 4 2026 Worship Service Messages",
    year: 2026,
    period: "Q4",
    category: "Worship Service",
    url: "https://www.youtube.com/playlist?list=PLSME8-YzGGX8",
    hasVerifiedUrl: true,
  },
  {
    id: "581317646",
    title: "Quarter 3 2026 Worship Service Messages",
    year: 2026,
    period: "Q3",
    category: "Worship Service",
    url: "https://www.youtube.com/playlist?list=PLLYGROywcECk",
    hasVerifiedUrl: true,
  },
  {
    id: "554750353",
    title: "Quarter 2 2026 Worship Service Messages",
    year: 2026,
    period: "Q2",
    category: "Worship Service",
    url: "https://youtube.com/playlist?list=PLQHZIgrsVzY3_ZqN4GowNmiXtK41G-kId&si=nG2LelxZwSbJbG1H",
    hasVerifiedUrl: true,
  },
  {
    id: "533288108",
    title: "Quarter 1 2026 Worship Service Messages",
    year: 2026,
    period: "Q1",
    category: "Worship Service",
    url: "https://youtube.com/playlist?list=PLQHZIgrsVzY13_xluV31swja9AI6Iw9Pw&si=KzUvEPY8YSOYGUjk",
    hasVerifiedUrl: true,
  },

  // --- 2025 Worship Service Message Videos ---
  {
    id: "465764696",
    title: "Quarter 1 2025 - Worship Service Messages",
    year: 2025,
    period: "Q1",
    category: "Worship Service",
    url: null,
    hasVerifiedUrl: false,
    notes: "Button-only item in saved Linktree HTML; link to YouTube channel playlists or update URL.",
  },
  {
    id: "465765090",
    title: "Quarter 2 2025 - Worship Service Messages",
    year: 2025,
    period: "Q2",
    category: "Worship Service",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "488646496",
    title: "Quarter 3 2025 - Worship Service Messages",
    year: 2025,
    period: "Q3",
    category: "Worship Service",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "503852076",
    title: "Quarter 4 2025 - Worship Service Messages",
    year: 2025,
    period: "Q4",
    category: "Worship Service",
    url: null,
    hasVerifiedUrl: false,
  },

  // --- 2026 Events Videos ---
  {
    id: "571576151",
    title: "Youth Retreat 2026",
    year: 2026,
    category: "Events & Retreats",
    url: "https://www.youtube.com/playlist?list=PLQHZIgrsVzY1L28Z2emIsUYSM6u3NbzjF",
    hasVerifiedUrl: true,
  },
  {
    id: "562603952",
    title: "Family & Youth Camp 2026",
    year: 2026,
    category: "Events & Retreats",
    url: "https://www.youtube.com/watch?v=8uGOKQDFp0Q&list=PLQHZIgrsVzY3ezbfo7W92WOGwFtV6FFuX",
    hasVerifiedUrl: true,
  },

  // --- 2025 Events Videos ---
  {
    id: "553483364",
    title: "Muntinlupa National High School Outreach 2025-2026",
    year: 2025,
    category: "Events & Retreats",
    url: "https://youtube.com/playlist?list=PLQHZIgrsVzY1KJrajqV7MZmvTTYB2pl56&si=5dK3em582odVrmMh",
    hasVerifiedUrl: true,
  },
  {
    id: "480993637",
    title: "2025 Events Highlights",
    year: 2025,
    category: "Events & Retreats",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "503852648",
    title: "Workers Retreat 2025 Videos",
    year: 2025,
    category: "Events & Retreats",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "482005583",
    title: "Youth and Young Professionals Retreat 2025",
    year: 2025,
    category: "Events & Retreats",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "480992766",
    title: "Balatan Bible Center Workers Training",
    year: 2025,
    category: "Events & Retreats",
    url: null,
    hasVerifiedUrl: false,
  },

  // --- Tithes and Lord's Supper Videos ---
  {
    id: "538739080",
    title: "2026 Tithes Exhortation",
    year: 2026,
    category: "Tithes & Lord's Supper",
    url: "https://youtube.com/playlist?list=PLQHZIgrsVzY3XBDmhVZjLGPXnKrmHuTNm&si=clvGOQa9jc9082tn",
    hasVerifiedUrl: true,
  },
  {
    id: "553482795",
    title: "Lord’s Supper Messages 2026",
    year: 2026,
    category: "Tithes & Lord's Supper",
    url: "https://youtube.com/playlist?list=PLQHZIgrsVzY2i33q8sUkGMvxuh-bJMnkK&si=iNQ6SKjTpoOZYvIZ",
    hasVerifiedUrl: true,
  },
  {
    id: "480977931",
    title: "2025 Tithes Exhortation",
    year: 2025,
    category: "Tithes & Lord's Supper",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "509940902",
    title: "Lord’s Supper Messages 2025",
    year: 2025,
    category: "Tithes & Lord's Supper",
    url: null,
    hasVerifiedUrl: false,
  },

  // --- Additional Tagalog Sermon Titles Referenced in Linktree Metadata ---
  {
    id: "bio-1",
    title: "Ang Salita ng Diyos Lang ang May Karapatang Humubog sa Iglesya",
    year: 2026,
    category: "Standalone Message",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "bio-2",
    title: "Kapag Ang Pagsunod ay May Kapalit",
    year: 2026,
    category: "Standalone Message",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "bio-3",
    title: "Tinawag sa Kabanalan",
    year: 2026,
    category: "Standalone Message",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: "bio-4",
    title: "Mabuting Katiwala",
    year: 2026,
    category: "Standalone Message",
    url: null,
    hasVerifiedUrl: false,
  },
];
```

### 5.4 Church Resources (`src/data/resources.ts`)
```ts
export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  format: "Flipbook" | "Google Drive" | "YouTube Playlist" | "Training Series";
  url: string | null;
  hasVerifiedUrl: boolean;
}

export const churchResources: ResourceItem[] = [
  {
    id: "469981676",
    title: "Statement of Faith",
    description: "Read the core doctrinal beliefs and foundational convictions of Bukangliwayway Baptist Church.",
    format: "Flipbook",
    url: "https://heyzine.com/flip-book/db8bd0e443.html",
    hasVerifiedUrl: true,
  },
  {
    id: "467959261",
    title: "Audio Bible",
    description: "Listen to downloadable and streamable Scripture recordings hosted on Google Drive.",
    format: "Google Drive",
    url: "https://drive.google.com/drive/folders/1gKHNdBO5MnVroVaxPJGQxpw6ZOFj13Me?usp=sharing",
    hasVerifiedUrl: true,
  },
  {
    id: "480990636",
    title: "Composition Songs - Official Roster",
    description: "Original congregational worship compositions and official music roster on YouTube.",
    format: "YouTube Playlist",
    url: "https://www.youtube.com/playlist?list=PLS56EQ45A3BQ",
    hasVerifiedUrl: true,
  },
  {
    id: "493088609",
    title: "Discipleship Group Training Lessons",
    description: "Structured small-group discipleship and leadership training sessions on YouTube.",
    format: "Training Series",
    url: null,
    hasVerifiedUrl: false,
  },
];
```

---

## 6. Page-by-Page Functional & UI Requirements

1. **Global Navigation (`Navbar.tsx`) & Footer (`Footer.tsx`)**
   * Sticky top navigation on `--color-early-light` (`#F7F3EF`) with subtle `--color-cloud-gray` (`#A7A6A8`) bottom border.
   * Left: Church crest logo + `"BUKANGLIWAYWAY BAPTIST CHURCH"` in `Cinzel` (`--color-morning-blue`).
   * Right: Links for **Home**, **Messages & Events**, **Resources**, and **About** (collapsing into an accessible mobile drawer below `768px`).
   * Footer on `--color-morning-blue` (`#243C96`) with white text, Lamentations 3:22–23 scripture quote, and direct icon buttons to YouTube and Facebook.

2. **Home Page (`/`)**
   * **Hero Banner:** Deep `--color-morning-blue` (`#243C96`) with subtle dawn gradient accents (`#6B3CA8` / `#F9C623`), church crest, `"A New Day in Christ"` / `"Resources Library"` subheading, and primary CTAs (*Watch Latest Message*, *Explore Resources*).
   * **Featured Message Spotlight:** Embedded responsive 16:9 YouTube player (or click-to-load thumbnail preview) for *Mabuting Katiwala ng Lakas at Kalusugan* (`https://youtu.be/RIyMZsH2wFA`) displaying scripture (`Marcos 12:30`), speaker (`Pastor Edward Loyola`), and date (`November 1, 2026`).
   * **Quick Access Grid:** 3–4 highlighted cards linking to *Statement of Faith*, *Audio Bible*, *November 2026 Worship Service Messages*, and *Composition Songs - Official Roster*.

3. **Messages & Events Page (`/messages`)**
   * **Interactive Filter Bar (`FilterBar.tsx`):**
     * Keyword search input (filters by title).
     * Year filter pills: `All`, `2026`, `2025`.
     * Category filter pills: `All`, `Worship Service`, `Events & Retreats`, `Tithes & Lord's Supper`, `Standalone Message`.
   * **Card Grid:** Displays matching `MediaItem` cards with year/period badges, category tags (`--color-violet-horizon`), and clear external YouTube action buttons (or a fallback link to `@BukangliwaywayBaptistChurchPH` when `hasVerifiedUrl` is `false`).

4. **Resources Page (`/resources`)**
   * Dedicated 2-column responsive grid for `churchResources` showing format badges (`Flipbook`, `Google Drive`, `YouTube Playlist`, `Training Series`), clear descriptions, and high-contrast action buttons (`--color-morning-blue` or `--color-violet-horizon` with `--color-dawn-gold` hover border).

5. **About & Visit Page (`/about`)**
   * Displays the church's mission (*Liwayway: New Beginnings*), logo symbolism breakdown (Praying Hands, Shield, Cross, Sunrise), core scripture references, location/worship schedule section (clearly marked as placeholder where exact times need confirmation), and social links.

---

## 7. Agent Implementation Checklist
- [ ] Scaffold Vite + React + TypeScript project (`npm create vite@latest`).
- [ ] Load `Cinzel` and `Montserrat` fonts in `index.html`.
- [ ] Implement `src/styles/tokens.css` and `src/styles/global.css` honoring all brand color contrast rules.
- [ ] Create `src/data/churchInfo.ts`, `src/data/messages.ts`, and `src/data/resources.ts` with all data from Section 5.
- [ ] Build reusable components (`Navbar`, `Footer`, `FeaturedMessageCard`, `FilterBar`, `MediaCard`, `ResourceCard`).
- [ ] Implement all four routes (`/`, `/messages`, `/resources`, `/about`) with responsive mobile-first layouts and keyboard focus states.
- [ ] Run `npm run build` and verify zero TypeScript or bundling errors.