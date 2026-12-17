# DESIGN_TOKENS.md — "The Engineering Dossier" (Recommended Direction)

Draft token sheet for the portfolio rebuild. Direction 01 is a sharp evolution of the existing Sept 2026 blueprint/editorial identity: a Swiss technical-journal dossier on warm paper, one accent, one shared WebGL instrument plate.

> **Palette law:** exactly 5 hex values exist in the system (4 neutrals + 1 accent). Every tint, rule, and hover state is an alpha mix of those values. No other hue enters CSS, SVG, canvas, or social images.

---

## 1. Color Tokens

```css
:root {
  /* Core palette — the only 5 hexes */
  --paper:      #F3EFE4;   /* Background */
  --surface:    #FBF9F3;   /* Raised plates, table headers, instruments */
  --ink:        #17191E;   /* Primary Ink */
  --ink-muted:  #5B5F69;   /* Muted Ink — AA normal text (5.56:1 on paper) */
  --accent:     #B4450F;   /* Burnt sienna — the only accent */

  /* Derived rules — alpha mixes of ink/accent/paper only */
  --rule-hairline: color-mix(in srgb, var(--ink) 14%, transparent);
  --rule-soft:     color-mix(in srgb, var(--ink) 8%, transparent);
  --accent-wash:   color-mix(in srgb, var(--accent) 8%, transparent);
  --on-ink-muted:  color-mix(in srgb, var(--paper) 70%, var(--ink)); /* #B1AFA9 on --ink = 8.0:1 */

  /* Inverted panel scope (hero, footer) — role swap, no new colors */
  --inv-bg:        var(--ink);
  --inv-text:      var(--paper);
  --inv-muted:     var(--on-ink-muted);
  --inv-rule:      color-mix(in srgb, var(--paper) 18%, transparent);
}
```

### Contrast register (WCAG 2.2, computed)

| Pair | Ratio | Permitted use |
|---|---|---|
| `--ink` on `--paper` | 15.31:1 | Body, headings, tables |
| `--ink` on `--surface` | 16.70:1 | Plate content |
| `--ink-muted` on `--paper` | 5.56:1 | Captions, meta, figcaptions (AA normal text) |
| `--ink-muted` on `--surface` | 6.07:1 | Table captions, stack lists |
| `--accent` on `--paper` | 4.81:1 | Links, inline labels, small accent text |
| `--accent` on `--surface` | 5.25:1 | Readouts, active labels |
| `--paper` on `--accent` | 4.81:1 | Solid accent button label |
| `--paper` on `--ink` | 15.31:1 | Inverted hero / footer text |
| `--on-ink-muted` on `--ink` | 8.02:1 | Inverted meta and captions |
| `--accent` on `--ink` | 3.18:1 | **Non-text only:** 2px rules, ≥24px display numerals, SVG/canvas strokes |

### Color rules

- Accent is never body text on `--ink`. On inverted panels it is limited to rules, strokes, numerals ≥24px, and focus rings.
- Status is never colour-only: `Active` = accent square + label, `Completed` = ink square + label, `Archived` = muted square + label. No green/teal/red.
- No gradients, no glow, no `box-shadow`, no `backdrop-filter`, no transparency blur.
- Sticky header: solid `--paper` + 1px hairline bottom border. No blur.

---

## 2. Typography Tokens

```css
:root {
  --font-display: "Fraunces", "Iowan Old Style", Georgia, serif;
  --font-body:    "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif;
  --font-mono:    "IBM Plex Mono", ui-monospace, "SFMono-Regular", Consolas, monospace;
}
```

**Weights loaded:** Fraunces variable (opsz 9–144, wght 500/600/700, italic 600 reserved for one phrase in the hero), IBM Plex Sans 400/500, IBM Plex Mono 400/500.

| Token | Size | Line-height | Tracking | Family / weight | Use |
|---|---|---|---|---|---|
| `--t-display` | `clamp(2.75rem, 7vw, 5.5rem)` | 1.02 | -0.02em | Fraunces 600 | Hero H1 |
| `--t-h2` | `clamp(1.75rem, 3.4vw, 2.5rem)` | 1.1 | -0.012em | Fraunces 600 | Section titles |
| `--t-h3` | `clamp(1.375rem, 2.4vw, 1.875rem)` | 1.15 | -0.008em | Fraunces 600 | Project / feature titles |
| `--t-h4` | `1.1875rem` (19px) | 1.25 | 0 | Fraunces 600 | Sub-heads, hard-part titles |
| `--t-lede` | `clamp(1.0625rem, 1.6vw, 1.25rem)` | 1.55 | 0 | Plex Sans 400 | Hero subline, feature lede |
| `--t-body` | `1.0625rem` (17px) | 1.65 | 0 | Plex Sans 400 | Body; `max-width: 66ch` |
| `--t-small` | `0.9375rem` (15px) | 1.55 | 0 | Plex Sans 400 | Table cells, captions |
| `--t-label` | `0.75rem` (12px) | 1.35 | 0.12em, uppercase | Plex Mono 500 | Kickers, badges, nav, figcaptions |
| `--t-mono-data` | `0.8125rem` (13px) | 1.5 | 0.02em | Plex Mono 400 | Stack lists, data tables |
| `--t-metric` | `clamp(1.5rem, 3vw, 2.25rem)` | 1.0 | -0.01em | Plex Mono 500 | Readouts, key figures |

**Rules**

- Fluid sizing only for display sizes; body and UI sizes stay fixed `rem`.
- Uppercase is reserved for mono labels and buttons. Never uppercase body or headings.
- One italic phrase per page, maximum.
- Line length: 62–68ch for prose; feature ledes max 58ch.

**Font loading**

- Self-host latin-subset WOFF2: Fraunces variable (~38KB) + Plex Sans 400/500 (~32KB) + Plex Mono 400/500 (~24KB); target ≤ 110KB total, ≤ 4 network requests.
- `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Fraunces only; `font-display: swap` everywhere; metric-matched fallback via `size-adjust` to hold CLS < 0.02.
- Google Fonts fallback is allowed via `<link>` with `preconnect` only. Never `@import` fonts from CSS.

---

## 3. Spacing, Grid & Layout Tokens

```css
:root {
  /* 4px base spacing scale */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 24px;  --space-6: 32px;  --space-7: 48px;  --space-8: 64px;
  --space-9: 96px;  --space-10: 128px; --space-11: 160px;

  --container: 1240px;
  --container-narrow: 760px;
  --gutter: clamp(20px, 4vw, 40px);
  --grid-cols: 12;
  --grid-gap: 24px;
  --measure: 66ch;
  --header-h: 64px; /* 56px at <= 640px */
}
```

**Layout rules**

- 12-column grid; hero split 7/5 (copy / instrument plate); feature body 1.35fr / 1fr; register row `64px 1.1fr 1.6fr auto`.
- Section rhythm: `--space-9` desktop → `--space-8` tablet → `--space-7` mobile.
- Case-study pages: 760px prose column with a 200px sticky margin rail (≥ 1100px) for section numbers and "On this page" anchors.
- Mobile: every two-column split collapses to one column at 900px; register rows restack to `num + name` then description at 640px.
- No horizontal overflow at 360px; tables scroll inside their own `.table-wrap` only.

---

## 4. Border, Radius & Elevation Rules

```css
:root {
  --radius: 2px;            /* default; 0 on full-bleed plates/tables */
  --border-hairline: 1px solid var(--rule-hairline);
  --border-structure: 2px solid var(--ink);
  --border-plate-top: 3px solid var(--ink);
  --border-accent: 2px solid var(--accent);
  --focus-ring: 2px solid var(--accent); /* offset 3px, never removed */
  --shadow: none;
}
```

- **Elevation = Surface fill + hairline border + 3px ink top rule.** Nothing else.
- **Buttons:** flat, 1px ink border, radius 2px, mono 13px uppercase, 12px × 22px padding; hover inverts to ink background + paper text in 140ms; active translates `translateY(1px)` instantly. No glow, no gradient sweep.
- **Plates/instruments:** `--surface` fill, hairline border, 3px ink top rule, 0–2px radius.
- **Tables:** hairline row rules, `--surface` header cells, mono uppercase `<th>` at 12px.
- **Badges/tags:** hairline border, 2px radius, mono 12px, `--paper` or `--surface` fill. No pills, no filled chips.
- **Dividers:** 2px ink for section heads; 1px hairline for rows, table lines, stack lists.

---

## 5. Motion Tokens

```css
:root {
  --ease-swift:  cubic-bezier(0.2, 0.8, 0.2, 1);  /* state changes, wipes */
  --ease-out:    cubic-bezier(0.2, 0.7, 0.2, 1);  /* reveals, lifts */
  --dur-1: 120ms;  /* hover colour/border, arrow nudges */
  --dur-2: 180ms;  /* nav indicator, dock state */
  --dur-3: 260ms;  /* instrument stroke draw-on */
  --dur-4: 320ms;  /* hard ceiling */
}
```

**JS constants:** `DAMP = 8` (per second, critically damped, `1 - exp(-DAMP * dt)`), `MAX_TILT = 5deg`, `PULSE_FPS = 30`, `HOVER_SETTLE_MS = 300`.

**Micro-interaction register**

| Interaction | Property | Duration / easing |
|---|---|---|
| Register row hover / focus | Accent underline scales X from left; row fills `--surface` | 140ms / `--ease-swift`; fill 120ms linear |
| Instrument plate schematic swap | Old strokes cut at `drawRange`, new strokes draw on staggered 20ms per stroke | cut 100ms; draw ≤ 260ms / `--ease-swift` |
| Pointer tilt on plate | Group rotation ±5° toward pointer, damped | `1 - exp(-8 * dt)`; settles in ~300ms; rAF stops after |
| Nav active indicator | 2px accent bar slides between items | 180ms / `--ease-out` |
| Button hover | Colour inversion | 140ms linear; active press = instant 1px down |
| Idle pulse on plate | One dot travels an edge; capped | 30fps, visible + motion-ok only |

**Banned motion:** overshoot/bounce springs, fade-up-on-scroll for sections, letter-by-letter text reveals, parallax on text, counters that animate numbers, carousels, anything longer than 320ms, anything that moves while offscreen.

**`prefers-reduced-motion: reduce`:** all transitions → 0.01ms; idle pulse and pointer tilt disabled; plate renders as static inline SVG; smooth scrolling disabled.

---

## 6. Signature WebGL Budget — "The Instrument Plate"

**Concept:** one orthographic Three.js canvas renders crisp technical line schematics (one per project, 15 total) in a shared plate. Hovering/focusing a register row swaps the schematic with a pen-plot stroke draw-on; pointer movement tilts the plate ±5°.

**Schematic data format (`schematics.json`):** `{ "slug": { "strokes": [ { "points": [[x,y],...], "role": "ink|accent|muted" } ] } }` in a 0–100 × 0–60 coordinate space. Same data renders both the WebGL plate and the static SVG fallback.

| Budget item | Hard limit |
|---|---|
| WebGL contexts per page | 1 (hero/register shared; never one per card) |
| Camera / scene | `OrthographicCamera`; no lights, no textures, no post-processing, no meshes |
| Geometry | `LineSegments` / `Line` from one pooled `BufferGeometry`; ≤ 160 segments per schematic; pool ≤ 2,000 vertices (~24KB) |
| Materials | 3 × `LineBasicMaterial` (ink, muted, accent); `alpha: true` to show CSS paper beneath |
| Pixel ratio | `Math.min(window.devicePixelRatio, 2)` |
| Idle loop | None. Pulse runs ≤ 30fps only while plate is visible and motion is allowed |
| Active loop | rAF only during pointer damping (~300ms settle) or a ≤ 260ms schematic swap |
| Pause hooks | `IntersectionObserver` (threshold 0.05) + `document.visibilitychange` |
| Allocations | Zero per frame: pre-allocated `Float32Array`, `Vector2`, `Color`; no `new BufferGeometry` in loops |
| Fallback triggers | No WebGL, context lost, `prefers-reduced-motion: reduce`, or viewport < 768px → render the same coordinates as inline SVG; register rows always carry a 2D SVG glyph |
| Page JS budget | ≤ 110KB gzip initial: tree-shaken Three.js (lines + orthographic only, ~55–65KB gzip) + app ~25KB + schematic data ~15KB |
| Targets | 60fps on Intel UHD 620 / Apple M1 / mid-range Android; LCP < 2.0s, INP < 100ms, CLS < 0.02; Lighthouse ≥ 95 desktop, ≥ 90 mobile |

**Implementation checklist**

- [ ] Three.js loaded as a deferred ES module; no global Three, no r128 CDN script.
- [ ] Canvas sized by `ResizeObserver`, DPR re-applied on resize, renderer disposed on page hide if needed.
- [ ] `render()` called only from the demand scheduler — never an unconditional `requestAnimationFrame` loop.
- [ ] Stroke transitions use `setDrawRange()`; no CSS filters or shader effects on the canvas.
- [ ] Pointer listeners passive; pointer tilt reads from a rAF-throttled store.
- [ ] Static SVG fallback tested with JavaScript disabled and with reduced motion forced.
- [ ] Keyboard path: register rows are real links; focus triggers the same schematic swap as hover; `:focus-visible` ring on rows.
- [ ] Battery check: DevTools performance trace confirms zero GPU work while offscreen or idle > 2s.

---

## 7. Content & IA Contract

**Four chapters, fifteen projects:**

| Chapter | Slug prefix | Projects |
|---|---|---|
| 01 Decision & Retrieval Systems | `01.x` | GridSentry AI, Diabetes Food Safety Navigator, AI-Driven Investment Advisory System, Heart Disease Prediction System |
| 02 Scientific ML & Computer Vision | `02.x` | AETHER, Aerial Scene Classification Benchmark, Multi-Stage Animal Recognition Pipeline, Industrial Defect Inspector |
| 03 Systems & Signals | `03.x` | FOS Operating System, Computational Geometry Desktop Application, EOG Eye Tracker, Signal Processing Framework |
| 04 Interactive & Web | `04.x` | Last Spark, Interactive 3D Portfolio, Stormy Pools Construction |

- **Flagship case studies (3):** GridSentry AI, Diabetes Food Safety Navigator, AETHER. Remaining 12 are two-tier folios built from `portfolio-projects/*.md` frontmatter.
- **Frontmatter → UI mapping:** `title`, `tagline` → lede; `domain` → chapter; `date_range` → meta row; `role` → meta row; `status` → status line (with square marker); `tech_stack` → spec list; `repo_url` / `live_url` → action buttons; `featured` → flagship styling.
- **`[VERIFY]` notes are internal only** and never render on public pages. Resolve the four launch blockers first: GridSentry AI vs Aegis-Grid naming + RAG corpus size, Diabetes endpoint count + LangChain badge, FOS solo/team role, Heart Disease 95% accuracy claim.
- **Single source:** project pages and the register are generated from `portfolio-projects/` so the site cannot drift from the verified project files.
