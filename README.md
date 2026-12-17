# Mohamed Hany — Portfolio

Source for Mohamed Hany's portfolio and project archive.

The live site is **framework-less static HTML/CSS/JS** (no build step, no `package.json`): root `*.html` pages, one entry stylesheet, procedural Three.js r128 scenes loaded from a CDN, and inline SVG diagrams. Project write-ups are Markdown with frontmatter in `portfolio-projects/`.

## Directory map

```text
.
├── index.html                     # Home (Sept 2026 v2 build, promoted from Test.zip)
├── gridsentry-ai.html             # Flagship case study
├── diabetes-food-safety.html      # Flagship case study
├── project-heart.html             # Case file (legacy page, v2 stylesheet)
├── project-eog.html               # Case file
├── project-signal.html            # Case file
├── project-stormy.html            # Case file
├── portfolio-projects/            # Verified project content (15 × <slug>.md + README.md index)
├── content/                       # Supporting content (not parsed by the site yet)
│   ├── cv/                        # Mohamed_Hany_Haridy_CV.pdf
│   ├── bio/                       # Reserved: structured bio / experience data
│   ├── projects/<slug>/           # Project-specific source docs (Diabetes project README)
│   └── sources/                   # PROJECTS.md, Aegis-Grid proposal PDF, case-study brief
├── docs/
│   └── DESIGN_TOKENS.md           # Target design system for the rebuild (internal)
├── src/
│   ├── styles/                    # main.css (entry) → tokens.css + base.css
│   ├── pages/                     # Reserved: page-level view modules
│   ├── lib/
│   │   ├── content/               # Reserved: Markdown parsing utilities
│   │   └── motion/                # Reserved: shared easing / animation helpers
│   └── components/
│       ├── canvas/                # Reserved: isolated Three.js / WebGL components + fallbacks
│       ├── ui/                    # Reserved: reusable UI primitives
│       ├── layout/                # Reserved: header, footer, index rail
│       └── sections/              # Reserved: page sections
├── public/                        # Static assets served as-is
│   ├── fonts/                     # Reserved: self-hosted WOFF2
│   ├── favicons/                  # Reserved
│   ├── og/                        # Reserved: Open Graph images
│   └── projects/<slug>/           # Reserved: optimized screenshots, one folder per project slug
├── _archive/                      # Superseded v1 files, old notes, original Test.zip (see its README)
└── README.md                      # This file
```

## Entry points and how they resolve

Because there is no bundler or router, the **root `*.html` files are the route views** and are kept at the required static-host paths (`index.html` at `/`). Page URLs are unchanged from the previous build.

- Every page loads `src/styles/main.css` (relative path, so it also works when opened from disk or hosted under a sub-path).
- `src/styles/main.css` is the single entry stylesheet. Its first rules are `@import` lines for Google Fonts (Fraunces, IBM Plex Sans, IBM Plex Mono), `./tokens.css` (CSS custom properties), and `./base.css` (reset, document defaults, utilities); the rest is layout/component CSS.
- Scripts are still inline in each page (hero grid scene in `index.html`; instrument canvases in `gridsentry-ai.html` and `diabetes-food-safety.html`). Extracting them into `src/pages/` and `src/components/canvas/` is the next step for the rebuild.
- Folders marked *Reserved* contain only `.gitkeep`.

## Local preview

No install or build step. Serve the folder root:

```powershell
python -m http.server 8080
# then open http://localhost:8080/
```

(Use a local server rather than `file://` so the ES-module-friendly setup, fonts, and `@import` behave like production.)

## Content workflow

- **`portfolio-projects/<slug>.md` is the single source of truth** for project facts. Frontmatter fields: `title`, `slug`, `tagline`, `domain`, `date_range`, `role`, `status`, `tech_stack`, `repo_url`, `live_url`, `featured`.
- `portfolio-projects/README.md` holds the master table, cross-source match table, CV experience/education context, filtered-out list, and the 20-item `[VERIFY]` register.
- `[VERIFY]` notes are **internal only** and must not be rendered on public pages. Resolve those items before launch.
- The project `.md` files and `docs/DESIGN_TOKENS.md` are preserved intact during the restructure; do not rewrite them casually.
- `docs/DESIGN_TOKENS.md` describes the recommended **"Engineering Dossier"** direction for the upcoming rebuild. The live site currently uses the tokens in `src/styles/tokens.css`.

## Archive

`_archive/` holds the superseded v1 site (`_archive/legacy-v1/`), earlier project notes, and the original `Test.zip` package. See `_archive/README.md` for provenance and manual-review flags.

> **Git:** this folder was not a Git repository when the restructure ran. Initialise one before starting the rebuild so the new architecture is tracked from its first commit.
