# Bukangliwayway Baptist Church Website

Official web application for **Bukangliwayway Baptist Church** (`@BukangliwaywayBaptistChurchPH`) in Katarungan Village, Muntinlupa City, Philippines — designed around the **Liwayway: New Beginnings** brand guidelines.

- **Live Site (GitHub Pages):** https://gabrieljamesbenedict.github.io/bukangliwayway-baptist-church/

## Features

- **Home (`/`):** Dawn-themed hero banner with `ChurchCrest`, click-to-load privacy-enhanced YouTube spotlight (`youtube-nocookie.com`) for the featured sermon, and a 4-card Quick Access Grid.
- **Messages & Events (`/messages`):** Searchable and filterable 2025–2026 archive across years (`2026`, `2025`) and categories (`Worship Service`, `Events & Retreats`, `Tithes & Lord's Supper`, `Standalone Message`).
- **Resources (`/resources`):** Direct access to the Statement of Faith flipbook, Audio Bible on Google Drive, Composition Songs official roster, and Discipleship Group Training Lessons.
- **About & Visit (`/about`):** *Liwayway: New Beginnings* mission, 4-part church crest symbolism, foundational Scripture references, location details, worship schedule notice, and social channels.

## Tech Stack

- **Framework:** Vite + React 19 + TypeScript
- **Routing:** React Router v7 (`BrowserRouter` with `basename={import.meta.env.BASE_URL}`)
- **Icons:** `lucide-react`
- **Styling:** Pure CSS Custom Properties (`Cinzel` headings + `Montserrat` body/UI)

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

For root-path deployments (such as Vercel or Netlify), override the Vite base path:

```bash
VITE_BASE_PATH=/ npm run build
```
