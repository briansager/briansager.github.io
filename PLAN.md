# PLAN.md — Interactive Engineering Portfolio (`briansager.github.io`)

## 1. Project Overview
Upgrade the existing static HTML portfolio at `briansager.github.io` into a modern, interactive, recruiter-ready web application with a **"Precision Engineering Workbench"** aesthetic. It must remain fast, professional, and scannable while offering playful, hardware- and systems-inspired micro-interactions.

## 2. Tech Stack (Zero-Cost / GitHub Pages)
- **Build Tool & Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Audio:** Native Web Audio API (synthesized subtle UI clicks, muted by default, zero external audio assets)
- **Deployment:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)
- **Backend / APIs:** None. All portfolio content lives in `src/data/portfolio.ts`.

## 3. Design System & Vibe
- **Aesthetic:** Clean, high-contrast technical minimalism (inspired by Linear, Vercel, and hardware datasheets).
- **Color Palette:**
  - *Dark Mode (Default):* Background `#0B0F14`, Surface `#121821`, Border `#1E293B`, Primary Text `#F1F5F9`, Muted Text `#94A3B8`, Primary Accent `#38BDF8` (Signal Cyan), Secondary Accent `#10B981` (Status Emerald).
  - *Light Mode:* Background `#F8FAFC`, Surface `#FFFFFF`, Border `#E2E8F0`, Primary Text `#0F172A`, Muted Text `#475569`, Primary Accent `#0284C7`, Secondary Accent `#059669`.
- **Typography:**
  - *UI / Headings:* `Inter` or `Plus Jakarta Sans`
  - *Technical Labels / Terminal / Badges:* `JetBrains Mono`
- **Grid & Texture:** Subtle CSS dot-grid background (`radial-gradient`) with low opacity so content stays razor-sharp.

## 4. Target Folder Structure
```text
briansager.github.io/
├── .github/workflows/deploy.yml
├── public/                     # Static assets (favicon, resume PDF, existing images)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky nav + Theme toggle + Sound toggle + Cmd+K trigger
│   │   ├── Hero.tsx            # Crisp intro, live "Available / Status" badge, CTA buttons
│   │   ├── CircuitSkills.tsx   # Interactive SVG circuit-trace skill & domain selector
│   │   ├── ProjectGrid.tsx     # Filterable project cards with spotlight hover & detail modal
│   │   ├── Credentials.tsx     # Timeline/grid for Education, Certifications, and Awards
│   │   ├── CommandPalette.tsx  # Cmd/Ctrl+K interactive terminal & quick-nav modal
│   │   └── Footer.tsx          # Clean contact links & copy-email micro-interaction
│   ├── data/
│   │   └── portfolio.ts        # Single source of truth migrated from existing HTML
│   ├── hooks/
│   │   ├── useSound.ts         # Web Audio API micro-click synthesizer (muted by default)
│   │   └── useTheme.ts         # Dark/Light mode persistence via localStorage
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── PLAN.md
├── package.json
├── tailwind.config.js
└── vite.config.ts              # Configured with base: '/' for user GitHub Pages site