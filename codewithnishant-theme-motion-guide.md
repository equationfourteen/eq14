# Design, Theme, Graphics & Motion Breakdown — `codewithnishant.dev` (Focused on `#how`)

> **Source analyzed:** `https://codewithnishant.dev/#how` (`index.html`, `/assets/chrome-BQYXWhn8.css`, `/assets/main-Brb-tXCc.css`, `/assets/main-DX7ZACfm.js`, `/assets/chrome-DF0FFWCR.js`, `/img/logos/brands.svg`)

---

## 1. Visual Aesthetic & Stack Overview

`codewithnishant.dev` combines **warm editorial print typography** (paper/ink tones, condensed grotesque display headings, monospace metadata) with **interactive systems-diagram UI** (live workflow simulators, dot-grid engineering boards, scrolling changelogs, and smooth scroll-choreographed storytelling).

- **Build & Runtime Stack:** Vite static bundle (`main.js`, `chrome.js`, `library.js`, `analytics.js`)
- **Smooth Scrolling:** **Lenis** (`lerp: 0.1`, `autoRaf: true`) synced to GSAP `ScrollTrigger.update` and `gsap.ticker.lagSmoothing(0)`
- **Scroll Choreography:** **GSAP + ScrollTrigger**
- **Responsive Diagram Scaling:** CSS Container Queries (`container-type: inline-size` with `cqw` units)
- **Page Transitions:** Native `@view-transition { navigation: auto }` + Speculation Rules `<script type="speculationrules">`
- **Icon & Brand System:** Inline SVG `<symbol>` sprite (41 UI icons) + external `/img/logos/brands.svg` sprite (25 tool/brand marks)

---

## 2. Color System & Dual Theme Tokens

The site supports **Dark** (default fallback in `:root`) and **Warm Paper Light** themes via `data-theme="dark" | "light"` on `<html>`, persisted in `localStorage("theme")` with an inline pre-paint script in `<head>` to prevent FOUC. Theme transitions animate via `transition: background-color .24s ease, color .24s ease` on `body`.

### Dark Theme (`:root`, `:root[data-theme="dark"]`)
| Token | Value | Role |
|---|---|---|
| `--bg` | `#0b0a09` | Primary obsidian-charcoal background |
| `--bg-2` | `#141210` | Elevated card / canvas surface |
| `--bg-3` | `#1d1a17` | Active node / secondary surface |
| `--fg` | `#f2e9da` | Warm bone-cream primary text |
| `--fg-2` | `rgb(242 233 218 / .74)` | Body copy & muted headings |
| `--fg-3` | `rgb(242 233 218 / .6)` | Captions, metadata, inactive steps |
| `--line` | `rgb(242 233 218 / .12)` | Subtle hairline dividers & borders |
| `--line-2` | `rgb(242 233 218 / .22)` | Emphasized borders & wireframe edges |
| `--accent` | `#d9694b` | Signature terracotta / burnt coral CTA & signal color |
| `--accent-hover` | `#e67a5b` | Hover accent |
| `--accent-text` | `#ee8b67` | High-contrast accent text on dark surfaces |
| `--on-accent` | `#140f0b` | Espresso ink text on accent buttons/badges |
| `--danger` | `#ff8a78` | "Before / chaos" pills & form error state |
| `--ok` | `#6fcf97` | "Live / verified / active" indicator dot & checkmarks |
| `--dot` | `rgb(242 233 218 / .07)` | Blueprint dot-grid dots |
| `--img-outline` | `oklch(1 0 0 / .1)` | Crisp inner border on photos |
| `--shadow` | `0 1px 2px rgb(0 0 0 / .4), 0 12px 32px -8px rgb(0 0 0 / .55)` | Elevated window shadow |

### Light Theme (`:root[data-theme="light"]`)
| Token | Value | Role |
|---|---|---|
| `--bg` | `#f3ecdf` | Warm cream paper canvas |
| `--bg-2` | `#ebe3d4` | Card & editorial block fill |
| `--bg-3` | `#e3d9c7` | Nested chip / bubble / secondary surface |
| `--fg` | `#17130f` | Deep espresso-black primary ink |
| `--fg-2` | `rgb(23 19 15 / .76)` | Secondary body text |
| `--fg-3` | `rgb(23 19 15 / .64)` | Labels & muted captions |
| `--line` | `rgb(23 19 15 / .12)` | Subtle paper rules |
| `--line-2` | `rgb(23 19 15 / .24)` | Window / button hairline borders |
| `--accent` | `#d9694b` | Signature terracotta |
| `--accent-hover` | `#cc5c3e` | Deeper terracotta on hover |
| `--accent-text` | `#a5432b` | Accessible dark terracotta for small text on cream |
| `--danger` | `#b42318` | Error / chaos tag ink |
| `--ok` | `#1f7a4a` | Success / live tag ink |
| `--dot` | `rgb(23 19 15 / .09)` | Blueprint dot-grid dots |
| `--shadow` | `0 1px 2px rgb(40 24 12 / .08), 0 14px 32px -10px rgb(40 24 12 / .22)` | Warm brown ambient shadow |

### Theme-Invariant Surface Constants
| Token | Value | Usage |
|---|---|---|
| `--field` | `#d9694b` | Full-bleed terracotta highlight panels (`.vs__col--me`, `.books__panel`) |
| `--on-field` | `#140f0b` | High-contrast dark ink on `--field` |
| `--on-field-2` | `rgb(20 15 11 / .8)` | Muted ink on `--field` |
| `--night` | `#140f0b` | Dark ink button (`.btn--ink`) & card surface |
| `--paper` | `#f5ede3` | Cream card/text against dark surfaces |

---

## 3. Typography & Type Scale

Self-hosted WOFF2 fonts (`@font-face` with `font-display: swap`):

| Role | CSS Variable | Font Family | Weights | Styling Details |
|---|---|---|---|---|
| **Display / Headlines** | `--f-display` | `"Anton", "Oswald", sans-serif` | `400` | Tight line-height `0.95–1.1`, `letter-spacing: 0`, tabular numerals (`font-variant-numeric: tabular-nums`) |
| **Body / UI** | `--f-body` | `"Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif` | `400, 500, 600, 700` | Base `17px / 1.6`, `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs |
| **Labels / Timestamps** | `--f-mono` | `"JetBrains Mono", ui-monospace, monospace` | `400, 500` | `12px`, `letter-spacing: .06em–.1em`, uppercase kickers, `tabular-nums` for log timestamps & counters |

### Fluid Size Tokens
- `--fs-h2`: `clamp(40px, 5.4vw, 88px)` (line-height `1.02`, `max-width: 16ch`)
- Hero `h1` (`.hero__title`): `clamp(44px, 4.7vw, 76px)` (`line-height: 0.98`)
- `--fs-h3`: `clamp(20px, .8vw + 14px, 26px)`
- `--fs-lede`: `clamp(18px, .6vw + 14px, 22px)`
- `--fs-body`: `17px`
- `--fs-sm`: `14px`
- `--fs-label`: `12px`

---

## 4. Layout, Surfaces & Visual Styling Patterns

- **Grid Container (`.wrap`):** `max-width: 1280px` + fluid horizontal gutter `--gutter: clamp(20px, 4vw, 48px)`, generous vertical section spacing `--section: clamp(96px, 12vw, 176px)`.
- **Hairline Borders Over Strokes:** Cards and interactive panels use `box-shadow: inset 0 0 0 1px var(--line)` (or `1.5px var(--line-2)`) rather than layout-shifting CSS borders.
- **Draft / Open States:** Unbuilt or placeholder cards switch to transparent background + `outline: 1.5px dashed var(--line-2); outline-offset: -1.5px` (`.board[data-stage="1"] .bnode`, `.result--open`).
- **Dot-Matrix Blueprint Surfaces:** Both `.canvas` (hero container, `22px × 22px` grid) and `.board__canvas` (`#how` board, `20px × 20px` grid) use subtle radial-gradient engineering dots:
  ```css
  background-image: radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 1.5px);
  background-size: 20px 20px;
  ```
- **Window Chrome Header (`.sys__bar`, `.board__bar`):** `46px` bar with 3 subtle monochrome macOS-style dots (`10px` circles in `--line-2`), centered title, and right-aligned pill badge (`.sys__live` / `.board__pill`).
- **Capsule Buttons (`.btn`):** `border-radius: 999px`, `min-height: 52px` (`40px` for `.btn--sm`), crisp tactile press (`:active { transform: scale(.96) }`).
- **Photo Framing:** Consistent `outline: 1px solid var(--img-outline); outline-offset: -1px` inner edge polish across rounded images (`12px–20px` radii).

---

## 5. Deep Dive: `#how` Section ("How I work")

The `#how` section (`section.how#how`) turns an abstract 6-step consulting workflow into a **scroll-scrubbed interactive system board** that transforms from business chaos into an automated, trained, self-improving pipeline as the user scrolls down — and reverses when scrolling back up.

### Sticky Scroll Track Architecture
- **Outer Track (`.how__track`):** `height: 532svh` on desktop (`472svh` on `max-width: 860px`), giving ~`88svh` of scroll distance per stage across 6 stages.
- **Pinned Viewport (`.how__stick.wrap`):** `position: sticky; top: calc(var(--nav-h) + 16px); height: calc(100svh - var(--nav-h) - 32px)`.
  - Desktop 2-column grid: `4fr` left step accordion (`.how__side`) + `7fr` right interactive board (`.board`).
  - Mobile (`<= 860px`): Reflows cleanly with `"How I work"` on top, `4:3` `.board` in the middle, and **only the active step** (`li.is-on`) visible underneath (`li:not(.is-on) { display: none }`).
- **ScrollTrigger Logic (`main.js`):**
  ```js
  ScrollTrigger.create({
    trigger: ".how__track",
    start: "top top+=80",
    end: "bottom bottom",
    onUpdate: (self) => setStage(Math.min(5, Math.floor(self.progress * 6)))
  });
  ```
  Each threshold change swaps `#board[data-stage="0..5"]`, updates `#boardTitle` (`Your business today` → `Blueprint` → `Build` → `Live` → `Handover` → `Next version`), updates `#boardPill` (`Before` → `Draft` → `In progress` → `Live` → `Your team` → `v2`), and highlights the matching `#howSteps li.is-on`.

### Stage-by-Stage Visual & Motion Choreography (`[data-stage="0".."5"]`)

Every internal coordinate on `.board__canvas` uses `aspect-ratio: 16 / 10` (`4 / 3` on mobile) and **`cqw` container-query units**, so the diagram scales proportionally at any width without breaking layout.

1. **Stage `0` — `1. Problem` (`"Your business today"` / pill: `Before` in `--danger`):**
   - Displays **6 tilted floating problem pills** (`.mess`) scattered via CSS custom properties (`--x`, `--y`, `--r` from `-4deg` to `+4deg`): tinted `#ff8a7814` with red dot indicator (`--danger`) and subtle red inset border.
   - `.bflow` (the 4-node pipeline) starts hidden below (`opacity: 0; transform: translateY(3cqw) scale(.97)`).
2. **Stage `1` — `2. Architect` (`"Blueprint"` / pill: `Draft`):**
   - All `.mess` pills scatter inward, shrink, and blur away (`opacity: 0; transform: translate(10cqw, 6cqw) rotate(0) scale(.6); filter: blur(4px)` over `.42s–.52s`).
   - `.bflow` glides up into view: 4 nodes (`Capture` → `Decide` → `Act` → `Report`) connected by dashed wires (`repeating-linear-gradient(90deg, var(--line-2) 0 6px, transparent 6px 11px)`).
   - Nodes have transparent fills with dashed blueprint outlines (`outline-color: var(--accent-text)`).
   - Top floating pills (`.bnote`) fade in above each node: **`Automate`**, **`Automate`**, **`You approve`** (human-in-the-loop), **`Measure`**.
3. **Stage `2` — `3. Build` (`"Build"` / pill: `In progress`):**
   - Dashed outlines vanish (`outline-color: transparent`), node cards fill with `--bg-2`, and wires become solid (`--line-2`).
   - Brand & tool SVG logos scale cleanly into each node (`.bnode__logos` transitions from `opacity: 0; scale(.8)` to `1`):
     - **Capture:** WhatsApp, Gmail, Instagram
     - **Decide:** Claude, OpenAI
     - **Act:** Google Calendar, User icon
     - **Report:** Google Sheets
4. **Stage `3` — `4. Deploy` (`"Live"` / pill: `Live` in `--ok`):**
   - Status pill turns green (`--ok`).
   - Glowing data-packet dots (`.bwire b`) begin traveling continuously from left to right along all 3 connecting wires (`@keyframes packet`, `1.6s linear infinite`, staggered by `calc(var(--i) * .4s)`).
5. **Stage `4` — `5. Train` (`"Handover"` / pill: `Your team` in `--ok`):**
   - `.bflow` smoothly slides upward from `top: 32%` to `top: 14%` (`.52s var(--ease-in-out)`) to open room below.
   - Left bottom: Team avatar stack (`.team`: overlapping circles `S`, `O`, `M` + `"Your team runs it"`) rises into place.
   - Right bottom: Angled workshop photo (`.team__photo`, `rotate(2deg)`) enters smoothly from below.
6. **Stage `5` — `6. Improve` (`"Next version"` / pill: `v2` in `--ok`):**
   - Workshop photo fades down; in its place, the **`.changelog` card** slides up (`Weekly review of what it got wrong`, `Fixes shipped to the live system`, `Next workflow picked` with `--ok` check/spark icons).
   - A terracotta **`v2` badge** (`.bnode__v`) pops with spring-like scale (`scale(.6) -> 1`) onto the top-right corner of the `Decide` node.
- **Step Accordion Motion (`.how__steps`):** Active step smoothly expands its description (`max-height: 0 -> 6.5em; opacity: 0 -> 1` in `.38s var(--ease-in-out)`), while step number switches to `--accent-text` and heading brightens to `--fg`.
- **Comparison Strip Below (`.vs`):** Two side-by-side rounded `22px` cards comparing *"A typical agency"* (muted `--bg-2`) against *"Working with me"* (full terracotta `--field` surface with bold `Anton` copy).

---

## 6. Graphics & Micro-UI Inventory Across the Site

1. **Vector Icon Sprite (`index.html`, 41 symbols):** Lightweight `1.5px–1.75px` rounded stroke icons (`i-arrow`, `i-arrow-out`, `i-search`, `i-sun`, `i-moon`, `i-spark`, `i-check`, `i-table`, `i-cal`, `i-chat`, `i-bolt`, `i-repeat`, etc.).
2. **Brand SVG Sprite (`/img/logos/brands.svg`, 25 symbols):** Monochrome/single-tint logos (`claude`, `anthropic`, `google`, `gemini`, `meta`, `instagram`, `facebook`, `whatsapp`, `threads`, `nvidia`, `github`, `youtube`, `x`, `tiktok`, `n8n`, `obsidian`, `gmail`, `sheets`, `calendar`, `apple`, `ollama`, `telegram`, `openai`, `linkedin`, `open-source`) colored dynamically via `var(--brand, currentColor)`.
3. **Hero Live System Simulator (`#sys`):**
   - Interactive 4-tab switcher (`Sales`, `Support`, `Ops`, `Marketing`) driving a 4-node workflow (`Inbound` → `AI` → `Human` → `CRM/Sheet`).
   - Live animated collaborator cursor (`#cursorMe`) with avatar pill tag (`Nishant`) that glides between nodes (`transition: transform .72s var(--ease-in-out)`) and auto-flips (`.is-flip`) near the right edge.
   - Real-time execution log rows sliding in with blur-fade (`log-in`) + monospace timestamps + pulsing green live indicator (`@keyframes pulse`).
4. **Proof Card Micro-Visuals (`.results`):**
   - Hand-crafted CSS UI vignettes inside `.result__vis`: color-coded AI/Team chat bubbles (`.vis-chat`), 5-column availability calendar grid (`.vis-cal`), proportional horizontal pipeline bar chart (`.vis-pipe`), and a dashed wireframe "open slot" card (`.result--open`).
5. **Playbooks Angled Wall (`#books`):**
   - Full-bleed terracotta panel (`--field`, `border-radius: 30px`) housing a `rotate(-6deg) scale(1.18)` dual-column thumbnail wall masked seamlessly into the right-hand copy block (`linear-gradient(90deg, transparent, var(--field) 12%)`), plus a raised cream featured card (`.books__latest`).

---

## 7. Complete Easing, Keyframe & Motion System

### Easing Tokens
- `--ease-out`: `cubic-bezier(.23, 1, .32, 1)` (snappy quintic deceleration for entrances, buttons, cursor, hovers)
- `--ease-in-out`: `cubic-bezier(.77, 0, .175, 1)` (dramatic symmetric glide for wire fills, cursor moves, node lifts, step accordions)
- GSAP Intro Easing: `"expo.out"`

### Keyframe Inventory
| Name | Duration & Curve | Effect |
|---|---|---|
| `pulse` | `2s ease-in-out infinite` | Green live status ring glow (`#sys .sys__live i`) |
| `log-in` | `.42s var(--ease-out) both` | Log row fades in from `translateY(8px)` + `blur(3px)` |
| `packet` | `1.6s linear infinite` | Data packet dot travels along `#how` workflow wires (`left: 0` → `100%`) |
| `marquee` | `48s linear infinite` | Continuous horizontal brand strip (`translate(calc(-50% - 24px))`) with gradient edge mask |
| `wall-up` | `60s linear infinite` | Playbook cover columns scroll vertically (`translateY(-50%)`; Column B `animation-direction: reverse`) |
| `panel-in` | `.32s var(--ease-out)` | Path tab switch entrance (`opacity: 0; translateY(8px)`) |
| `sp-in` | `.18s var(--ease-out)` | `Cmd+K` search dialog modal pop-in (`translateY(-6px) scale(.99)`) |
| `ph-sheen` / `ph-in` | `1.4s ease-in-out infinite` / `.26s ease-out` | Thumbnail shimmer skeleton before `.is-loaded` fade-in |
| `intro-fallback` | `0s linear 2.4s forwards` | Safety fallback restoring hero visibility if JS intro stalls |

### Scroll & Interactive Choreography
1. **Hero Entrance (`hc()`):** Waits for `document.fonts.ready` (1s race timeout), removes `.js-intro`, runs GSAP timeline (`stagger: 0.08`, `.hero__copy > *` from `y: 22` in `1s`, `.sys` from `y: 28, scale: 0.98` in `1.1s`).
2. **Hero System Autoplay (`Jf()`):** `IntersectionObserver` (`threshold: 0.25`) starts/pauses the step timer (`200ms` start, `1250ms` per node, `3600ms` pause before cycling to next tab).
3. **`#how` Sticky Scrub (`rc()`):** `ScrollTrigger` maps vertical scroll progress over `532svh` to discrete board states `0..5`.
4. **Horizontal Pinned Loop (`#loop`, `ic()`):** `ScrollTrigger` pins `.loop__pin` (`scrub: 0.6`), translates `#loopTrack` horizontally (`-maxX`, `ease: "none"`), highlights centered `.lcard.is-on`, and drives the `--p` progress bar (`scaleX(var(--p))`) under the 6-step `#ruler`.
5. **Smart Sticky Navbar (`vt()`) & Floating CTA Bar (`Et()`):** Navbar hides on downward scroll (`> 4px`, after `240px`) and reappears on upward scroll or `focusin`; bottom floating newsletter bar reveals past `#results` and hides near `#paths`, `.hero`, `#newsletter`, `.foot`, or open modals.

### Reduced Motion Support (`@media (prefers-reduced-motion: reduce)`)
- Disables Lenis smooth scroll (`smooth = false` when `Kn` is true), disables marquee & vertical wall animations (`animation: none`), freezes wire packets (`left: 45%`), converts `.brands__track` to a static wrapping grid, forces `#sys` to show completed state immediately, changes `#loop` to native horizontal scroll-snap (`overflow-x: auto; scroll-snap-type: x mandatory`), and collapses CSS transitions to `1ms`.
