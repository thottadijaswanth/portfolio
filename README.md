# The Unwritten Archive

An interactive, fantasy manuscript developer portfolio built for **Thottadi Jaswanth** (*"Some stories are told. Others are built."*).

Designed in a cohesive antique parchment, sepia ink, and engraved gold visual system, **The Unwritten Archive** presents a five-chapter interactive tome narrated optionally by *The Archivist*, alongside a streamlined **Quick Professional View** for recruiters.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Animations:** Framer Motion + CSS 3D perspective transforms
- **Icons & Artwork:** Lucide React + custom engraved SVG filigree, seals, and portal archways
- **Audio & Narration:** Procedural Web Audio API soundscape & optional Web Speech API narration (both off by default)

## Features

- **Archive Entrance & The Archivist:** Atmospheric chamber with subtle candlelight, floating dust motes, Archivist dialogue, and instant **Skip Intro** / **Enter Directly** controls.
- **Interactive 3D Book Navigation:** Five navigable chapters with bookmark tabs, page-turn transitions, progress indicators, keyboard arrow navigation (`←` / `→`), and a persistent **Table of Contents**.
- **Chapter I — The Author:** Engraved parchment portrait, introduction, domains of craft, academic timeline (B.Tech, Diploma, SSC), and verified internship/training records (IBM ICE & HMI Engineering Services).
- **Chapter II — The Spellbook:** Filterable illuminated sections covering Programming Languages, Computer Science Foundations, AI & Related Areas, and Development & Tools.
- **Chapter III — The Worlds I've Built:** Five engraved project portals (**ResumeIQ**, **ResumeCraft**, **Memoir**, **CompileX**, **DataLens**) opening into dedicated project environments with full-screen screenshot galleries and live deployment/release links.
- **Chapter IV — The Milestones:** Chronological achievement ledger, LeetCode & GeeksforGeeks profiles, and a filterable gallery of 14 verified certificates with a zoomable full-screen lightbox.
- **Chapter V — The Unwritten Chapter:** Direct contact actions, email copy utility, social/coding links, and verified PDF resume download.
- **Quick Professional View:** Streamlined single-page parchment mode for fast recruiter review.
- **Accessibility & Performance:** WebP-optimized lazy-loaded images, `prefers-reduced-motion` support + manual motion toggle, keyboard navigation, and zero horizontal overflow across desktop, tablet, and mobile viewports.

## Local Setup

### Prerequisites

- Node.js 20+ (tested on Node.js 24)
- npm 10+

### Installation & Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

The production bundle is emitted to `dist/`.

## Deployment

### Render (Static Site)

This repository includes a [`render.yaml`](render.yaml) Blueprint configured for a **Render Static Site**:

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **SPA Routing:** Rewrite rule `/* -> /index.html`

### GitHub Pages

A workflow is also included in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using `VITE_BASE_PATH=./`.
