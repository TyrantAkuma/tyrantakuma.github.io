# Harshit Gupta — Systems Engineering & Developer Monograph

An editorial, high-performance personal portfolio website for Harshit Gupta ([@tyrantakuma](https://github.com/tyrantakuma)), Computer Science undergraduate at Vellore Institute of Technology, Chennai.

Designed with clean typography, responsive layout, procedural Three.js WebGL geometry, GSAP choreography, and Lenis smooth scrolling.

---

## 1. Architectural Highlights

- **Procedural 3D WebGL Canvas:** Three.js geometric visualization with pointer parallax and `IntersectionObserver` suspension when off-screen.
- **Editorial Layout:** Responsive grid architecture with high optical readability and clear hierarchical typography.
- **Motion Choreography:** Built on smooth cubic-bezier transitions with full `prefers-reduced-motion` accessibility support.
- **Data-Driven Architecture:** All profile data, projects, and experiments are decoupled into typed configurations in `src/data/`.
- **Featured Case Studies:**
  - **Workers' Connect:** Real-time task coordination using telecom-based non-IP communication channels (Indian Patent 202641105832).
  - **Network Log Analyser:** Relational log parsing and intrusion anomaly detection in Python and MySQL.
  - **Robotics & Embedded Systems:** Hardware microcontroller interfacing and autonomous robotics at Robotics Club VITC.

---

## 2. Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, React 19)
- **Language:** TypeScript 5 (strict typing)
- **Styling:** Tailwind CSS with custom CSS variables
- **3D / WebGL:** Three.js
- **Animation:** GSAP & Lenis smooth scrolling
- **Icons:** Lucide React

---

## 3. Directory Layout

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout, metadata, fonts
│   │   ├── page.tsx                    # Monograph composition
│   │   └── globals.css                 # Theme tokens & base styles
│   ├── components/
│   │   ├── canvas/                     # Three.js 3D WebGL components
│   │   ├── navigation/                 # Navigation bar & ticker
│   │   ├── sections/                   # Portfolio sections
│   │   └── ui/                         # Modals, custom cursor, icons
│   ├── data/                           # Typed data sources
│   │   ├── profile.ts                  # Profile, coordinates, academic info
│   │   ├── projects.ts                 # Verified case studies
│   │   ├── experiments.ts              # Technical lab experiments index
│   │   └── experience.ts               # Timeline & milestones
│   ├── hooks/                          # Custom hooks (Lenis, parallax, motion)
│   └── types/                          # TypeScript definitions
├── public/                             # Static assets
└── package.json
```

---

## 4. Setup & Running

### Prerequisites
- Node.js 18+ or 20+
- npm 9+

### Development
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```
