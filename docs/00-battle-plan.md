# CompanyOS Battle Plan: Obsidian Personal Portfolio
**Document ID:** `docs/00-battle-plan.md`  
**Generated:** 2026-11-20  
**Classification:** Product (from scratch)  
**Domain:** Tech / Creative Frontend Engineering / Systems Portfolio  
**Motion Intensity:** Medium (Editorial / Motion Graphics Academy standard)

---

## 1. Domain Detection & Classification
- **Primary Domain:** Creative Engineering & Digital Systems Monograph
- **Sub-domains:** 
  - Software Infrastructure & Decision Engines (Aegis Insurance Tech)
  - Robotics & Hardware Automation (Embedded, Kinematics, ROS2)
  - Interactive WebGL / Shader 3D (ThreeUI / Three.js procedural sculpture)
  - High-precision Animation Choreography (GSAP, ScrollTrigger, Mask Reveals)
- **Design Philosophy:** Anti-slop, editorial rigor (Taste Skill), procedural WebGL depth (ThreeUI), micro-interaction craft (21st.dev), kinetic timeline pacing (GSAP).

---

## 2. Force Sizing & Agent Roster

| Role | Codename | Responsibility | Model Weight |
|---|---|---|---|
| Master Orchestrator & Creative Director | `@CEO_Director` | Strategic alignment, 4 "W"s, Motion Commandments, artifact gates | `inherit` |
| Business & Portfolio Analyst | `@MarketResearcher` | Profile modeling, project narratives, audience mapping, zero-fabrication gate | `flash` |
| Systems & UI Architect | `@ArchitectDB` | Next.js App Router, Three.js canvas architecture, GSAP ScrollTrigger registry, data schema contracts | `inherit` |
| Senior Creative Frontend Engineer | `@FrontendEngineer` | Component implementation, Tailwind v4/v3 obsidian design tokens, Three.js shaders, modular sections | `inherit` |
| Motion Choreographer | `@MotionDesigner` | Graph editor velocity curves, mask reveals, text hold times ($1.0\text{s} + 0.3\text{s}/\text{w}$), reduced-motion fallbacks | `inherit` |
| QA & Performance Auditor | `@QATester` | Multi-viewport testing (1920, 1440, 1366, 768, 390px), Core Web Vitals, WebGL memory cleanup, accessibility | `flash` |
| Technical Writer | `@TechnicalWriter` | Technical colophon, configuration guide, data modification manual | `flash` |

---

## 3. Phase Sequencing & Milestones

```mermaid
flowchart LR
    P0["Phase 0\nBattle Plan"] --> P1["Phase 1\nResearch & 4 'W's"]
    P1 --> P2["Phase 2\nArt Direction & Architecture"]
    P2 --> P3["Phase 3\nSetup & Core Layouts"]
    P3 --> P4["Phase 4\nProcedural 3D & WebGL"]
    P4 --> P5["Phase 5\nGSAP Choreography"]
    P5 --> P6["Phase 6\nBrowser QA & Responsive Audit"]
    P6 --> P7["Phase 7\nRefinement & Delivery"]
```

1. **Gate 1 (Current):** Research, Art Direction, Design System, and Homepage Blueprint approved.
2. **Gate 2:** Next.js project initialized with Tailwind, Lucide, Three.js, React Three Fiber, GSAP, and TypeScript.
3. **Gate 3:** Data contracts established in `src/data/` for projects, experiments, and timeline.
4. **Gate 4:** All 7 sections constructed in static high-fidelity editorial layouts (Background $\rightarrow$ Foreground).
5. **Gate 5:** Three.js procedural obsidian hero sculpture integrated with off-screen pause and pointer parallax.
6. **Gate 6:** GSAP ScrollTrigger animations, smooth text mask reveals, and project modals active.
7. **Gate 7:** Browser preview verification across desktop and mobile, zero console errors, clean build.

---

## 4. Directory Structure Plan

```
c:\antigravity\portfolio\
├── docs/
│   ├── 00-battle-plan.md
│   ├── 01-market-requirements.md
│   └── 02-architecture.md
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── ObsidianHeroScene.tsx
│   │   │   └── ProceduralSculpture.tsx
│   │   ├── navigation/
│   │   │   ├── Navbar.tsx
│   │   │   └── StatusTicker.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── IntroSection.tsx
│   │   │   ├── SelectedWorkSection.tsx
│   │   │   ├── ExperimentsSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── ui/
│   │   │   ├── ProjectModal.tsx
│   │   │   ├── TextReveal.tsx
│   │   │   ├── MagneticButton.tsx
│   │   │   └── CustomCursor.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── experiments.ts
│   │   └── experience.ts
│   ├── hooks/
│   │   ├── useLenis.ts
│   │   ├── useReducedMotion.ts
│   │   └── useWindowSize.ts
│   └── types/
│       └── index.ts
├── public/
│   └── fonts/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```
