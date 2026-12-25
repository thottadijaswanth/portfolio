# Thottadi Jaswanth — Developer Portfolio

A modern, dark editorial personal portfolio website for **Thottadi Jaswanth** — Computer Science undergraduate, software developer, and competitive programmer based in Visakhapatnam, India.

Built with React, TypeScript, Tailwind CSS v4, Framer Motion, and GSAP, the site showcases six real-world software projects with distinct visual layouts, interactive media previews, a playable DotLink concept board, a filterable gallery of 14 verified certificates, and smooth, accessible animations.

## Preview

![Portfolio Portrait](public/images/jaswanth-portrait.webp)

| ResumeIQ | DataLens | CompileX |
| :---: | :---: | :---: |
| ![ResumeIQ Preview](public/projects/resumeiq/01-landing.webp) | ![DataLens Preview](public/projects/datalens/02-quality-score.webp) | ![CompileX Preview](public/projects/compilex/03-terminal.webp) |

## Key Features

- **Editorial Noir Design System** — Deep obsidian ground (`#07080A`), warm bone typography (`#F4F1EA`), restrained brushed brass accents (`#D4B483`), hairline borders, subtle film grain, and `Plus Jakarta Sans` + `Instrument Serif` + `JetBrains Mono` typography.
- **Custom Cursor & Micro-interactions** — Spring-lagging custom cursor with contextual labels (`WORK`, `LIVE`, `INSPECT`, `ZOOM`, `DRAG`, `PROOF`, `COPY`) enabled strictly on fine-pointer desktop devices, plus magnetic buttons and animated navigation indicators.
- **Scroll Choreography** — Editorial intro preloader, top scroll-progress hairline, staggered hero text reveal, subtle parallax framing, and reduced-motion support via `MotionConfig reducedMotion="user"`.
- **Six Distinct Project Showcases** — Bespoke layouts rather than identical cards, paired with a full-screen case-study modal & keyboard-navigable screenshot lightbox:
  - **ResumeIQ** — AI/NLP bulk resume screening & candidate ranking platform
  - **DataLens** — No-code data cleaning, statistical profiling & ML comparison workspace
  - **CompileX** — Multi-language browser IDE (C, C++, Java, Python) with terminal & test-case runner
  - **Memoir** — Private cross-platform Flutter diary with Windows Hello unlock & Google Drive sync
  - **ResumeCraft** — Split-pane structured resume builder with live A4 preview & PDF export
  - **DotLink** — Offline-first Android logic puzzle game featuring all 4 app screenshots plus a playable 5×5 mini concept demo
- **Filterable Certifications Archive** — All 14 authentic certificates (upright, WebP-optimized) filterable by category (`Hackathons`, `Internships`, `Certifications`, `Academic Merit`, `Other`) with a full-size lightbox viewer, credential metadata, original PDF links, and online verification links.
- **Performance & Accessibility** — All imagery optimized to crisp WebP assets, lazy-loaded below the fold, semantic HTML, focus-visible rings, Open Graph metadata, and responsive layouts across desktop, tablet, and mobile viewports.

## Technology Stack

- **Framework**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion, GSAP (`ScrollTrigger`)
- **Icons**: Lucide React (+ minimal brand SVG icons)
- **Asset Pipeline**: `sharp` (WebP optimization & orientation correction)

## Project Structure

```text
├── public/
│   ├── certificates/          # 14 upright WebP certificates + original PDFs
│   ├── images/                # Optimized portrait WebP
│   ├── projects/              # Optimized screenshots for all 6 projects
│   ├── favicon.svg
│   └── Thottadi_Jaswanth_Resume.pdf
├── src/
│   ├── components/            # Modular section, cursor, modal, and demo components
│   ├── data/portfolio.ts      # Structured portfolio content and metadata
│   ├── App.tsx
│   ├── index.css              # Design tokens and Tailwind v4 styles
│   └── main.tsx
├── index.html                 # SEO, Open Graph metadata & fonts
├── render.yaml                # Render static site blueprint
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node.js 24)
- npm 10+

### Installation

```bash
git clone https://github.com/thottadijaswanth/portfolio.git
cd portfolio
npm install
```

### Development Commands

```bash
# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deployment Note

Automated deployment in `.github/workflows/deploy.yml` is intentionally set to manual trigger (`workflow_dispatch`) so pushes to `main` do not deploy automatically without explicit approval. A `render.yaml` blueprint is also included for static hosting on Render.

## Contact

- **Email**: jaswanththottadi@gmail.com
- **GitHub**: [github.com/thottadijaswanth](https://github.com/thottadijaswanth)
- **LinkedIn**: [linkedin.com/in/jaswanth-thottadi](https://www.linkedin.com/in/jaswanth-thottadi/)
- **LeetCode**: [leetcode.com/u/vdOziJsqrH](https://leetcode.com/u/vdOziJsqrH/)
- **GeeksforGeeks**: [geeksforgeeks.org/profile/sleepyshirrr7](https://www.geeksforgeeks.org/profile/sleepyshirrr7)
