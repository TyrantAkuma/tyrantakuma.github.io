# Phase 1: Strategic Discovery & Market Requirements
**Document ID:** `docs/01-market-requirements.md`  
**Framework:** Motion Graphics Design 4 "W"s & Enterprise Requirements Analysis

---

## 1. The 4 "W"s Strategic Framework

### A. WHO — Target Audience & Visual Literacy
- **Primary Audience:** Technical founders, venture capital partners, engineering directors, elite software labs, robotics research leads.
- **Visual Literacy Level:** Very high. They frequently review portfolios and instantly detect cookie-cutter templates, generic AI boilerplate, standard dark purple SaaS themes, and unearned buzzwords.
- **Viewing Environment:** High-DPI MacBook Pro displays, large 4K external monitors ($1920\times1080$, $1440\times900$), as well as mobile devices ($390\times844$) during quick link sharing on LinkedIn or Twitter/X.
- **Cognitive Requirement:** They value technical substance, architectural clarity, real systems engineering depth, and restrained aesthetic taste over circus animations.

### B. WHY — Narrative Thesis & Core Emotional Takeaway
- **The Core Thesis:** "This engineer does not merely write scripts or build toy web apps; they build resilient systems at the physical and software frontier with the aesthetic rigor of an elite design studio."
- **Emotional Takeaway:** Authority, mathematical precision, craftsmanship, and quiet confidence.
- **Differentiation:** Rejecting all AI portfolio cliches (no neon cyan/purple glows, no floating 3D spheres without physics or purpose, no centered three-line cliche headers, no fake testimonials).

### C. WHERE — Canvas, Formats & Audio Environment
- **Canvas:** Responsive Web Canvas (fluid responsive viewport scaling from 360px to 2560px).
- **Default Theme Mode:** Obsidian Monochromatic (`#050505` Void Black to `#F1F1F1` Off-White). High tonal contrast meeting WCAG AA/AAA legibility standards.
- **Audio Environment:** Sound-off by default, prioritizing visual kinetic rhythm and micro-interaction tactile feedback.

### D. WHAT — Technical Restrictions & Compliance
- **Zero Fabrication Principle:** Do NOT invent fake revenue numbers, non-existent client logos, or false metrics. Project entries must describe realistic, verifiable engineering architectures (decision engines, ROS2 perception pipelines, memory-mapped streams).
- **Performance Budget:** 
  - First Contentful Paint (FCP) $< 1.2\text{s}$.
  - WebGL Canvas: Automatic draw loop suspension via `IntersectionObserver` when off-screen.
  - Animation: Full respect for `prefers-reduced-motion` media query.

---

## 2. Reference Site Analysis & Applied Insights

### Reference A: ThreeUI (`threeui.com`)
- **Key Extract:** Procedural WebGL geometry, shader-driven depth, subtle metallic reflectivity, controlled camera choreography.
- **Reinterpretation for this Portfolio:** 
  - Avoid creating a full-page WebGL game or heavy 3D scene that steals focus.
  - Implement an **Obsidian Monolith Sculpture**: a procedural metallic geometric structure (gyroid / sculptural wireframe manifold) with directional rim lighting and micro-roughness.
  - The sculpture sits in deliberate asymmetric tension with the hero headline, reacting gently to pointer movement without lagging the main thread.

### Reference B: Taste Skill (`tasteskill.dev`)
- **Key Extract:** Anti-slop philosophy, editorial hierarchy, strict color restraint, intentional whitespace, browser-based inspection across viewports.
- **Reinterpretation for this Portfolio:**
  - Strict monochromatic palette (Void Black, Obsidian, Charcoal, Graphite, Ash Grey, Silver, Off-White).
  - Editorial grid layout that shifts between dense technical metadata columns and expansive typographic statements.
  - Ban all generic gradients, rainbow skill pills, and floating meaningless icons.

### Reference C: 21st.dev (`21st.dev`)
- **Key Extract:** High-craft React components, magnetic button physics, masked text reveals, tabbed technical inspectors, subtle border glows and grain textures.
- **Reinterpretation for this Portfolio:**
  - Interactive project detail drawer / modal for deep-dive case studies.
  - Numbered experiments index with live interactive telemetry readouts.
  - Magnetic CTA interactions and clipboard copy with tactile micro-states.

### Reference D: GSAP (`gsap.com`)
- **Key Extract:** Timeline choreography, ScrollTrigger, SplitText mask reveals, CustomEase velocity curves.
- **Reinterpretation for this Portfolio:**
  - Velocity curves: Snappy ease-out (`cubic-bezier(0.16, 1, 0.3, 1)` / `power3.out`).
  - Stagger timing: 60ms to 100ms offset between elements.
  - Text hold times enforced via formula: $\text{Hold Time} \ge 1.0\text{s} + 0.3\text{s} \times \text{word count}$.
  - Zero simultaneous pop animations.
