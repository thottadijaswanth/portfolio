# The Unwritten Archive

**Live Portfolio:** https://thottadi-jaswanth-portfolio.onrender.com/

An interactive, fantasy manuscript developer portfolio built for **Thottadi Jaswanth** (*"Some stories are told. Others are built."*).

Designed in a cohesive antique parchment, sepia ink, and engraved gold visual system, **The Unwritten Archive** presents a five-chapter interactive tome guided by *The Archivist*, alongside a streamlined **Quick Professional View** for recruiters.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Animations & Spatial Depth:** GSAP + ScrollTrigger, Framer Motion, CSS 3D perspective transforms, and selective lazy-loaded Three.js / React Three Fiber
- **Icons & Artwork:** Simple Icons, Lucide React, and custom engraved SVG filigree, seals, and portal archways
- **Audio:** Opt-in procedural Web Audio API archive soundscape (off by default, with volume control)

## Features

- **Choreographed Archive Entrance:** Threshold approach, 3D gothic doors parting, *THE UNWRITTEN STORY* rising and opening its cover, Archivist subtitle pacing with Pause/Resume, and instant **Skip Intro**.
- **Interactive Book Navigation:** Five navigable chapters with destination-specific transitions, bookmark tabs, progress indicators, keyboard arrow navigation (`←` / `→`), and a persistent **Table of Contents**.
- **Chapter I — The Author:** Ink-drawing portrait reveal, introduction, domains of craft, ScrollTrigger academic timeline (B.Tech, Diploma, SSC), and verified internship/training records (IBM ICE & HMI Engineering Services).
- **Chapter II — The Spellbook:** Physical 3D double-page spellbook spread covering Programming Languages, Computer Science Foundations, AI & Machine Learning, Development Frameworks, and Developer Tools with authentic SVG icons.
- **Chapter III — The Worlds I've Built:** Five engraved portals (**ResumeIQ**, **ResumeCraft**, **Memoir**, **CompileX**, **DataLens**) with bespoke animated interactive environments, horizontal world-to-world sliding, actual screenshots, and verified **Live Demo** links.
- **Chapter IV — The Milestones:** Progressive illustrated timeline, LeetCode & GeeksforGeeks profile links, and a filterable gallery of 14 verified certificates with a zoomable full-screen lightbox.
- **Chapter V — The Unwritten Chapter:** Unfolding closing folio, direct contact actions, engraved social/coding seals, and verified PDF resume download.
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

- **Live URL:** https://thottadi-jaswanth-portfolio.onrender.com/
- **Blueprint:** [`render.yaml`](render.yaml)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **SPA Routing:** Rewrite rule `/* -> /index.html`

### GitHub Pages

A workflow is also included in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using `VITE_BASE_PATH=./`.
