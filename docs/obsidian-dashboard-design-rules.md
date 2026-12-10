# OBSIDIAN / FLUID — Reusable Dashboard Design Rules

A portable design system distilled from the portfolio implementation. Apply the visual language to a new project dashboard while adapting information architecture and data visualizations to that project's domain.

## 1. Design intent

Build a dark, editorial instrument panel: quiet, precise, tactile, and technical. Use monochrome contrast, strong type hierarchy, fine rules, disciplined metadata, and a small number of expressive visual moments. Let the dashboard’s real data and workflows remain primary; decorative effects must clarify hierarchy or state.

**Source:** project brief, “OBSIDIAN / FLUID” and “Project Showcase Refinement” sections [1]; implementation at [2], [3].

## 2. Color tokens

Use these base tokens:

| Token | Hex | Use |
|---|---:|---|
| Void | `#050505` | Page canvas, deepest background |
| Obsidian | `#101010` | Raised panels and quiet controls |
| Charcoal | `#191919` | Dividers, card surfaces, subtle borders |
| Graphite | `#303030` | Active outlines, selection accents |
| Ash | `#858585` | Secondary labels and metadata |
| Silver | `#C4C4C4` | Supporting emphasis, icons |
| Off-white | `#F1F1F1` | Main text and high-priority actions |

Rules:
- Keep most surfaces near-black; create hierarchy with small luminance steps rather than colorful panels.
- Reserve off-white for primary text, selected states, and the strongest action.
- Use no blue/purple gradients, neon, or broad glow treatments.
- Use gradients only to imply light, depth, or material; keep them restrained.

**Source:** CSS design tokens and ambient / scene styling [2]; palette is explicitly specified in the brief [1].

## 3. Typography

- Use a clean sans serif for headings, explanatory copy, and values.
- Use monospace for navigation labels, timestamps, IDs, status, units, table headers, and technical annotations.
- Set section headings large, compact, and editorial; use uppercase sparingly for navigational or catalog labels.
- Use tracking on small mono labels; keep body copy comfortable and muted rather than tiny.
- For dashboards, align numeric values and units consistently; use tabular numerals when available.

**Source:** Geist Sans and Geist Mono loaded in [3]; typographic roles visible in [2], [4], [5].

## 4. Layout and hierarchy

- Establish a clear page frame with a restrained top bar and one primary content column or grid.
- Organize content into numbered sections or concise group labels when it improves orientation.
- Give the primary metric, chart, or workflow the largest visual weight; place metadata and controls around it.
- Use asymmetry deliberately: a wide main view paired with a narrower detail or telemetry rail works well.
- Prefer generous section spacing, thin separators, and consistent edge alignment.
- Keep cards square or only subtly rounded; avoid pill-heavy, generic SaaS styling.
- At narrow widths, collapse to one column and preserve reading order and key actions.

**Source:** hero grid and responsive rules [2]; split list/telemetry layout [5]; selected work two-column composition [4].

## 5. Surfaces, borders, and texture

- Use flat dark surfaces with thin charcoal borders.
- Separate adjacent content with hairline rules before adding more cards.
- Hover or selected states may lift the surface by one tone and brighten the border.
- Use fine grain sparingly in a visual stage; keep it away from dense data tables and small text.
- Grid or dot patterns are optional background utilities, used only when they support measurement or technical context.

**Source:** panel and hover rules in [2], [4], [5]; grain overlay in [2]; grid utilities in [2].

## 6. Data visualization and project-specific imagery

- Draw visuals from the domain: network topology for networking, traces for systems, timelines for activity, component diagrams for architecture, physical outlines for hardware.
- Label chart axes, units, ranges, time windows, and status in the same mono metadata style.
- Keep chart colors monochrome by default. Use one restrained accent only when it encodes a meaningful category or alert.
- Do not fabricate metrics or decorate with arbitrary numbers. Show provenance or an honest empty state when values are unavailable.
- Use a distinct visual treatment per project/data domain; do not force the liquid-metal hero motif into every panel.

**Source:** project preview variants and real project metrics [4]; active experiment detail and telemetry [5]; brief’s instruction to use appropriate project-specific visuals [1].

## 7. Interaction and motion

- Motion should communicate state change, hierarchy, or continuity. Keep the resting dashboard calm.
- Use brief color/border changes for hover and selection; use small directional shifts for linked actions.
- Make active rows obvious through a surface lift, border marker, or brighter text.
- Reserve larger motion for a meaningful reveal or primary visualization.
- Respect `prefers-reduced-motion`; provide an equivalent static visual where animation is nonessential.
- Avoid scroll hijacking, constant motion behind data, and animation that delays reading or control.

**Source:** reduced-motion CSS [2], static-scene fallback [6], and pointer/scroll/visibility handling in [7]; interaction patterns [4], [5]; motion guidance in brief [1].

## 8. Navigation and controls

- Keep primary navigation short and persistent where the page is long.
- Label controls plainly; use mono micro-labels only for supporting technical context.
- Use off-white fill for the primary action; quiet actions should be text or outlined.
- Provide visible keyboard focus and adequate hit areas.
- Use native scrolling and responsive navigation.

**Source:** navbar component [8]; focus styles and responsive rules [2]; explicit usability constraints in brief [1].

## 9. Accessibility and responsive behavior

- Keep contrast high for primary text and never encode status by color alone.
- Ensure keyboard focus is visible; interactive rows/cards must be keyboard operable.
- Support reduced motion and a non-WebGL/static fallback.
- On mobile, stack columns, simplify visual effects, and retain essential data, labels, and actions.
- Do not depend on hover to expose important content.

**Source:** focus and reduced-motion rules [2]; keyboard activation in project cards [4]; static and WebGL fallback paths [6], [7]; responsive styles [2].

## 10. Dashboard translation checklist

Before shipping a dashboard based on these rules:
1. Identify the one primary task and make it the strongest region.
2. Map real entities and metrics to panels; remove portfolio-only labels and ornamental sculpture unless relevant.
3. Define a small set of semantic states (normal, selected, warning, error) and encode them consistently.
4. Check empty, loading, stale, and error states.
5. Verify mobile, keyboard, reduced-motion, and dense-data readability.
6. Validate every displayed metric and source label against the project’s real data.

## Sources and citations

### Local implementation sources
- [1] User-provided project brief: `C:\Users\harsh\.codex\attachments\81ece194-4fad-462c-a151-41133ca921c5\Pasted text.txt`, especially sections 2, 7, 10, 11.
- [2] `src/app/globals.css` — palette, type tokens, surfaces, responsive layout, motion and focus styles.
- [3] `src/app/layout.tsx` — Geist font setup and page metadata.
- [4] `src/components/sections/SelectedWorkSection.tsx` — editorial project rows, domain visuals, metric strips, keyboard behavior.
- [5] `src/components/sections/ExperimentsSection.tsx` — filterable index, active detail/telemetry panel, status and stack treatment.
- [6] `src/components/canvas/ObsidianHeroScene.tsx` — reduced-motion static fallback.
- [7] `src/components/canvas/ProceduralSculpture.tsx` — shader art direction, pointer response, visibility pause, resize and disposal.
- [8] `src/components/navigation/Navbar.tsx` — persistent navigation, status, responsive menu, primary action.

### External references named by the brief
These informed the portfolio brief’s direction; this document does not claim the project copies their design:
- [9] ThreeUI — https://threeui.com/ (3D / shader inspiration; cited in brief).
- [10] Taste Skill — https://www.tasteskill.dev/ (art direction and editorial composition; cited in brief).
- [11] 21st.dev — https://21st.dev/ (React interaction patterns; cited in brief).
- [12] GSAP — https://gsap.com/ (motion choreography; cited in brief).

For a dashboard, treat the local source files as evidence of the implemented system. Treat the external sites as references listed by the original brief, not as claims of direct implementation or endorsement.

