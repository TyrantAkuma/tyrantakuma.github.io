# Phase 2: Architecture, System Design & Blueprint
**Document ID:** `docs/02-architecture.md`  
**Generated:** 2026-11-20  

---

## 1. Design System & Obsidian Token Architecture

### 1.1 Color Palette (60-30-10 Distribution)
- **60% Foundational Canvas:**
  - `void-black`: `#050505` (Deep viewport ground)
  - `obsidian`: `#101010` (Surface planes, cards, elevated containers)
- **30% Structural & Architectural Geometry:**
  - `charcoal`: `#191919` (Card borders, section divider rules, navigation pill)
  - `graphite`: `#303030` (Coordinate grids, baseline markers, inactive pagination)
- **10% Eyecatcher Typography & Accents:**
  - `ash-grey`: `#858585` (Technical metadata, timestamps, units, labels)
  - `silver`: `#C4C4C4` (Sub-headlines, hover states, secondary actions)
  - `off-white`: `#F1F1F1` (Monolith headlines, primary reading text, focal vectors)

### 1.2 Typography Hierarchy
- **Display / Monumental Headline:** `font-sans` (Geist / Inter Tight / Neue Montreal style), weight 600-700, tracking `-0.035em`, uppercase or sentence case with surgical kerning.
- **Body / Editorial:** `font-sans`, weight 400-500, leading relaxed (1.6), tracking `-0.01em`.
- **Technical Annotations / Coordinates:** `font-mono` (IBM Plex Mono / JetBrains Mono), tracking `0.05em`, uppercase, size `0.75rem` (`12px`) to `0.875rem` (`14px`).

### 1.3 Asymmetric Grid System
- 12-column responsive fluid grid with 80% Action-Safe boundaries.
- Asymmetry creates kinetic expectation:
  - Hero: 7-column typographic masthead offset against 5-column 3D sculpture.
  - Selected Work: Alternating 8:4 and 4:8 split layouts with full-bleed image reveals.
  - Experiments: Monospace terminal index with expandable row telemetry.

---

## 2. Technical Stack & Component Architecture

### Tech Stack
- **Framework:** Next.js 15 (App Router, React 19 / React 18, TypeScript)
- **Styling:** Tailwind CSS with custom obsidian theme tokens & CSS variables
- **3D / WebGL:** Three.js + React Three Fiber / Drei (Selective procedural sculpture, shader uniforms)
- **Animation Choreography:** GSAP 3 + ScrollTrigger (Timeline control, mask reveals, scrub parallax)
- **Icons:** Lucide React (feather-light, minimal stroke)
- **Smooth Scroll:** Lenis (buttery, hardware-accelerated momentum scroll)

### Component Tree
```
App Root (layout.tsx)
├── Navbar (Floating obsidian pill, status ticker, section anchor jump)
├── CanvasLayer (ObsidianHeroScene with Three.js ProceduralSculpture)
├── MainContent (page.tsx)
│   ├── HeroSection (Section 01)
│   ├── IntroSection (Section 02)
│   ├── SelectedWorkSection (Section 03)
│   ├── ExperimentsSection (Section 04)
│   ├── AboutSection (Section 05)
│   ├── ExperienceSection (Section 06)
│   └── ContactSection (Section 07)
├── ProjectModal (Full-screen architectural case study drawer)
├── CustomCursor (Subtle magnetic ring, hidden on touch/mobile)
└── FooterColophon (Stack credits, render footprint, copyright)
```

---

## 3. Data Schema Contracts (Strictly Typed & Zero-Fabrication)

```typescript
// src/types/index.ts

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'Aegis Infrastructure' | 'Robotics & Hardware' | 'Systems & Software';
  tagline: string;
  year: string;
  clientOrOrg?: string;
  role: string;
  overview: string;
  architecturalDecisions: string[];
  technologies: string[];
  metrics: {
    label: string;
    value: string;
    subtext?: string;
  }[];
  links: {
    github?: string;
    live?: string;
    paper?: string;
  };
  visual: {
    aspect: 'video' | 'wide' | 'square';
    type: 'procedural' | 'image' | 'shader';
    src?: string;
  };
}

export interface Experiment {
  id: string;
  index: string; // e.g., "EXP-01"
  name: string;
  domain: 'Kernel / Memory' | 'Robotics / Kinematics' | 'Distributed Systems' | 'Graphics / Shaders';
  description: string;
  status: 'PROTOTYPED' | 'BENCHMARKED' | 'ACTIVE' | 'ARCHIVED';
  technologies: string[];
  githubUrl?: string;
  telemetry: {
    metric: string;
    value: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'FOUNDING' | 'RESEARCH' | 'ENGINEERING';
  highlights: string[];
  stack: string[];
}
```

---

## 4. Section-by-Section Homepage Blueprint

### SECTION 01 — HERO
- **Atmosphere:** Fullscreen cinematic viewport ($100\text{vh}$).
- **Typography:**
  - Micro-metadata top rail: `SYS_STATUS: OPTIMAL // COORD: 37.7749° N, 122.4194° W // LOCAL_TIME: UTC+0`
  - Monumental headline: `ENGINEERING SYSTEMS THAT MATTER.` with split-word reveal.
  - Subhead: `SOFTWARE ENGINEER // ROBOTICS RESEARCHER // STARTUP CO-FOUNDER`
- **3D Sculpture:** Procedural obsidian geometric sculpture (gyroid/monolith) on right rail, rotating slowly with mouse parallax, metallic reflections, depth fog.
- **Scroll Indicator:** Monospaced `SCROLL TO EXPLORE ↓` with fine hairline stroke.

### SECTION 02 — INTRODUCTION
- **Layout:** Asymmetric 2-column editorial manifesto.
- **Left Rail (Sticky):** Monospaced section label `02 // THESIS` and engineering disciplines.
- **Right Rail:** Large editorial statement (28px - 36px):
  *"I build at the boundary of software infrastructure and physical machinery. From autonomous risk decision engines at Aegis to multi-axis kinematics in robotics, my focus is deterministic execution, extreme reliability, and systems that withstand real-world chaos."*
- **Animation:** GSAP ScrollTrigger masked line-by-line reveal.

### SECTION 03 — SELECTED WORK
- **Layout:** Editorial case study cards with deep spatial rhythm.
- **Projects Highlighted:**
  1. **Aegis** — Real-Time Insurance Decision Engine & Risk Graph
  2. **Apex-Kinematics** — Multi-Axis Robotic Perception & Actuation Solver
  3. **HyperStream** — Low-Latency Memory-Mapped Stream Ingestion Framework
- **Interactions:** Hover reveals architectural wireframe overlay; click expands full case-study drawer (`ProjectModal`) with technical breakdown and verifiable system metrics.

### SECTION 04 — ENGINEERING & EXPERIMENTS
- **Layout:** Terminal-style technical index table (`[EXP-001]` to `[EXP-006]`).
- **Content:**
  - Custom Arena Memory Allocator (C99 / Rust)
  - Real-Time IMU Extended Kalman Filter
  - WebGL Raymarched Volumetric Shader
  - Distributed Raft Consensus Engine
  - High-Torque Brushless Motor Driver Firmware
- **Interaction:** Interactive telemetry meters and instant code snippet popover on row hover.

### SECTION 05 — ABOUT & PHILOSOPHY
- **Layout:** Monographic split.
- **Left:** Monochromatic duotone portrait / hardware lab bench photo.
- **Right:**
  - Academic grounding: Computer Science degree, focus on systems, algorithms, and distributed computation.
  - Philosophy: "First-principles engineering", "Hardware and software co-design", "Measure twice, optimize once".

### SECTION 06 — EXPERIENCE & TIMELINE
- **Layout:** Minimalist chronological vertical timeline with hairline connectors.
- **Positions:** Co-Founder & Systems Lead (Aegis), Robotics Research Assistant, Software Engineering Intern.
- **Design:** Crisp monospace dates, bullet points emphasizing architecture, zero invented fluff.

### SECTION 07 — CONTACT & TERMINAL COLOPHON
- **Headline:** `INITIATE DIRECT TRANSMISSION`
- **Actions:** 
  - One-click copy email button with tactile copied state and soundless feedback.
  - Direct links: GitHub (`github.com/...`), LinkedIn, Substack/Technical Notes.
  - Technical Colophon: Next.js 15, Three.js, GSAP, Tailwind CSS, 0% AI-slop guarantee.

---

## 5. Motion Graphics Choreography & Principles
- **Commandment 1 (Eyecatcher):** Each section possesses exactly one visual hierarchy peak (e.g., in Hero it's the headline; in Work it's the active project visual).
- **Commandment 2 (Groups):** Elements animate in coherent Gestalt bundles (badge + headline + metadata).
- **Commandment 3 (Managing Time):** Stagger offsets of 80ms; text hold times strictly satisfy $\text{Hold Time} \ge 1.0\text{s} + 0.3\text{s} \times \text{words}$.
- **Commandment 4 (Asymmetry Creates Tension):** Diagonal rhythm in layouts prevents static centered fatigue.
- **Commandment 5 (Repetition for Recognition):** Uniform cubic-bezier easing `cubic-bezier(0.16, 1, 0.3, 1)` throughout.
- **Commandment 6 (Natural & Reasonable):** Subtle inertia and damping; zero infinite unnatural wobbles.
