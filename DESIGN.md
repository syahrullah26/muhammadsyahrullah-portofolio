---
version: 1.0
name: Muhammad Syahrullah — Full-Stack Editorial Portfolio
description: "A warm editorial and technical precision design system adapted from the Figma monochrome hairline methodology. Built on a Cream (#FFFDD0) canvas and Espresso Brown (#4B3621) ink and inverse surfaces, with Pandan Green (#4C9A2A) used deliberately as a controlled accent for active states, focus rings, and subtle structural markers. Typography pairs a clean variable sans (Inter / SF Pro Display) with positive-tracked monospace (JetBrains Mono / IBM Plex Mono) for eyebrows, metadata, and technical labels, using light-to-regular weights (320, 330, 400) and tight display tracking. Layout relies on generous whitespace, 80px vertical section rhythm, hairline inset/offset rules instead of heavy drop shadows, and zero AI-slop neon gradients or glowing cards."
colors:
  primary: "#4B3621"
  on-primary: "#FFFDD0"
  ink: "#4B3621"
  ink-muted: "#4B3621B3"
  surface: "#FFFDD0"
  surface-subtle: "#F7F3D8"
  surface-inverse: "#4B3621"
  on-dark: "#FFFDD0"
  on-dark-muted: "#FFFDD0B3"
  accent: "#4C9A2A"
  on-accent: "#FFFDD0"
  focus-ring: "#4C9A2A"
typography:
  hero-display:
    fontFamily: Inter
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -1.25px
  display-lg:
    fontFamily: Inter
    fontSize: 52px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -1.15px
  display-md:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.66px
  title-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.55px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 330
    lineHeight: 1.45
    letterSpacing: -0.14px
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.14px
  body-light:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 320
    lineHeight: 1.5
    letterSpacing: -0.12px
  title-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  nav-link:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: normal
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: normal
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: normal
  eyebrow-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.64px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: 0.6px
rounded:
  xs: 2px
  sm: 4px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  container-max-width: 1280px
  container-padding-x: 24px
  section-padding-y: 80px
  header-gap: 8px
  card-gap: 24px
  button-primary-padding-y: 12px
  button-primary-padding-x: 22px
  button-primary-2-padding-y: 22px
  button-primary-2-padding-x: 32px
  button-ghost-padding-y: 8px
  button-ghost-padding-x: 10px
components:
  header:
    backgroundColor: "#FFFDD0"
    textColor: "#4B3621"
    borderBottom: "1px solid #4B362129"
    height: 76px
  button-primary:
    backgroundColor: "#4B3621"
    textColor: "#FFFDD0"
    hoverBackgroundColor: "#3A2919"
    borderRadius: 8px
    height: 46px
  button-primary-large:
    backgroundColor: "#4B3621"
    textColor: "#FFFDD0"
    hoverBackgroundColor: "#3A2919"
    borderRadius: 16px
    height: 76px
  button-secondary:
    backgroundColor: "transparent"
    textColor: "#4B3621"
    hairlineShadow: "inset 0 0 0 1px #4B362129"
    hoverHairlineShadow: "inset 0 0 0 1px #4B362166"
    borderRadius: 8px
    height: 46px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "#4B3621"
    hoverColor: "#4C9A2A"
    borderRadius: 8px
    height: 38px
  language-toggle:
    activeBackgroundColor: "#4C9A2A"
    activeTextColor: "#FFFDD0"
    inactiveTextColor: "#4B3621B3"
    borderRadius: 9999px
  project-card:
    backgroundColor: "#FFFDD0"
    borderRadius: 24px
    hairlineShadow: "inset 0 0 0 1px #4B362129"
    hoverHairlineShadow: "inset 0 0 0 1px #4C9A2A"
  footer:
    backgroundColor: "#4B3621"
    textColor: "#FFFDD0"
    borderTop: "1px solid #FFFDD029"
---

# Muhammad Syahrullah — Portfolio Design System

## 1. Overview

This design system adapts the disciplined editorial structure and hairline surface philosophy of the Figma marketing system into a personal portfolio for **Muhammad Syahrullah**, a Full-Stack Web Developer and IT Web Developer at Dewa United.

Instead of high-contrast pure black-and-white (`#000000` / `#FFFFFF`) or generic dark-mode neon developer templates, this system uses **Cream (`#FFFDD0`)** as the primary canvas and **Espresso Brown (`#4B3621`)** as the primary ink and dark inverse surface, paired with **Pandan Green (`#4C9A2A`)** as a measured, intentional accent.

The design prioritizes clarity, real engineering proof, generous whitespace, and structured hierarchy:
- **Editorial restraint:** Sections breathe with an `80px` vertical rhythm and `1px` hairline rules (`#4B362129` on light surfaces, `#FFFDD029` on dark surfaces) rather than heavy drop shadows or glowing effects.
- **Weight discipline:** Typography uses light-to-regular weights (`320`, `330`, `400`). Scale and negative display letter-spacing create hierarchy without relying on heavy bolding or decorative typewriters.
- **Controlled accent:** Pandan Green (`#4C9A2A`) highlights active states (such as the active `EN | ID` language toggle), focus outlines, and subtle status/marker cues—never flooding entire sections or adding artificial glow.
- **Real work first:** Experience and featured full-stack work are surfaced directly in the main page flow with clear context, stack, and role rather than hidden inside modals or generic skill grids.

## 2. Color Palette & Roles

The color system follows an **80 / 15 / 5** balance: warm Cream and Espresso Brown carry the page structure and readable copy, translucent hairline tints separate regions cleanly, and Pandan Green acts as a focused accent.

### Core Palette Tokens
- **Cream Canvas (`surface`, `#FFFDD0`):** Main page background and fixed top navigation surface.
- **Subtle Cream (`surface-subtle`, `#F7F3D8`):** Optional soft surface tint for structured summary strips, experience rows, or metadata panels while maintaining high contrast with `#4B3621`.
- **Espresso Ink & Primary (`primary` / `ink`, `#4B3621`):** Primary text, headings, primary action buttons (`button-primary`, `button-primary-large`), and structural borders.
- **Muted Espresso (`ink-muted`, `#4B3621B3`):** Secondary body copy, role subtitles, and supporting captions.
- **Espresso Inverse (`surface-inverse`, `#4B3621`):** High-contrast footer surface and inverted blocks.
- **On-Dark Cream (`on-dark`, `#FFFDD0`):** Primary text and links on Espresso Inverse surfaces.
- **On-Dark Muted (`on-dark-muted`, `#FFFDD0B3`):** Secondary labels and metadata on dark surfaces.
- **Pandan Accent (`accent` / `focus-ring`, `#4C9A2A`):** Controlled accent for active language state (`EN` / `ID`), keyboard focus outlines (`2px dashed #4C9A2A` with `4px` offset), and subtle active/marker indicators.
- **On-Accent Cream (`on-accent`, `#FFFDD0`):** Text or icons placed over `#4C9A2A` active pills/badges.

### Surface & Border Hairlines
- **Light Hairline (`#4B362129`):** Inset hairline ring (`inset 0 0 0 1px #4B362129`) and `1px` dividers on `#FFFDD0`.
- **Light Hairline Hover (`#4B362166` or `#4C9A2A`):** Hover hairline emphasis on interactive cards and secondary buttons.
- **Dark Hairline (`#FFFDD029`):** Top border and subtle dividers inside `#4B3621` footer blocks.

### Gradients & Effects Policy
- **No gradients** on backgrounds, buttons, badges, or text.
- **No neon or drop-shadow glow** on icons, cards, or typography.
- **No status pills with pulsing dots** or cliché floating badges in the hero.

## 3. Typography

### Font Families
- **Display & Body Sans (`Inter`, fallback `"SF Pro Display"`, `system-ui`, `-apple-system`, `sans-serif`):** Used for hero statements, section headings, body copy, navigation links, and buttons. Variable font support allows smooth rendering of weights `320`, `330`, and `400`.
- **Technical Monospace (`JetBrains Mono`, fallback `"IBM Plex Mono"`, `ui-monospace`, `SFMono-Regular`, `monospace`):** Used exclusively at weight `400` with positive tracking for section eyebrows (`eyebrow-mono`), stack tags, dates/roles, and compact labels (`label-mono`).

### Type Scale
| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `hero-display` | `80px` (scales responsively on mobile) | `400` | `1.02` | `-1.25px` | Primary hero display name/statement |
| `display-lg` | `52px` | `400` | `1.05` | `-1.15px` | Major page/section display headings |
| `display-md` | `40px` | `400` | `1.12` | `-0.66px` | Section headings (`Selected Work`, `Experience`, `Contact`) |
| `title-lg` | `28px` | `400` | `1.2` | `-0.55px` | Project titles and sub-section headers |
| `body-lg` | `18px` | `330` | `1.45` | `-0.14px` | Positioning summary and lead paragraphs |
| `body` | `16px` | `400` | `1.5` | `-0.14px` | Standard descriptions and case study copy |
| `body-light` | `16px` | `320` | `1.5` | `-0.12px` | Secondary copy and footer links |
| `title-sm` | `16px` | `400` | `1.4` | `normal` | Card subheadings and list titles |
| `nav-link` | `15px` | `400` | `1.2` | `normal` | Top navigation links |
| `button` | `14px` | `400` | `1.2` | `normal` | Button labels |
| `caption` | `14px` | `400` | `1.45` | `normal` | Metadata, dates, and supporting notes |
| `eyebrow-mono` | `13px` | `400` | `1.3` | `0.64px` | Uppercase mono section eyebrows |
| `label-mono` | `12px` | `400` | `1.1` | `0.6px` | Tech stack chips, indices (`01`, `02`), and compact labels |

### Typography Rules
- Keep weights strictly within `320`, `330`, and `400`. Do not introduce `600`/`700`/`800` heavy weights.
- Tight negative letter-spacing applies to sans-serif headings (`-0.55px` to `-1.25px`); positive letter-spacing applies to monospace labels (`0.6px` to `0.64px`).
- Never use monospace for long narrative paragraphs.

## 4. Layout & Section Architecture

The portfolio uses a single centered container (`max-width: 1280px`, horizontal padding `24px` on mobile and desktop) with `80px` vertical spacing between sections (`section-padding-y: 80px`).

### Recommended Section Flow (Structured & Scannable)
1. **Top Header (`76px`, `#FFFDD0`, `1px solid #4B362129` bottom hairline):**
   - Left: Brand mark / name (`Muhammad Syahrullah`) linking to top.
   - Center/Right: Clean navigation links (`Work`, `Experience`, `Capabilities`, `Contact`), an `EN | ID` language switcher pill (active state in `#4C9A2A` with `#FFFDD0` text), and one primary action (`Contact` or `Resume`).
   - Mobile: Clean compact bar with menu drawer toggle and `EN | ID` switcher.
2. **Hero Section (Editorial Split Layout):**
   - Clear positioning as a **Full-Stack Web Developer** (e.g., building scalable web applications, dashboards, and full-stack systems across frontend, backend/APIs, and databases).
   - Direct primary CTA (`View Selected Work`) in `#4B3621` and secondary CTA (`Experience & CV` or `Get in Touch`) with hairline border `#4B362129`.
   - Authentic portrait/field photo framed cleanly with `24px` (`rounded.xl`) corners and a `1px` hairline border—no heavy drop shadow or floating badges.
3. **Selected Work (Case-Study Cards, `24px` radius):**
   - Highlights real production and full-stack projects directly on the page:
     - **Dewa United Store Redesign** (UI/UX & frontend architecture focus, stack tags, role, and summary of user experience & conversion goals).
     - **Project Manager Dashboard** (interactive project & report tracking workspace, stack tags, and key workflow).
     - **Dewa United Overtime** (employee overtime recording & approval workflow, database/backend/frontend stack, and role).
     - Additional full-stack/web projects as applicable.
   - Each card stays concise and scannable: project title, mono index/category, concise problem/solution summary, tech stack chips, and clear action (case study detail / live link / repository when available).
4. **Experience Section (Directly Visible on Page):**
   - Surfaces **IT Web Developer — Dewa United** (`Des 2025 – Present`, Tangerang Selatan, Banten) and prior experience clearly on the main page—no hiding core career history behind a modal.
   - Highlights core responsibilities cleanly: full-stack engineering, system stability/maintenance, database management/query optimization, and responsive UI/UX refinement.
5. **Capabilities & Stack (Grouped by Function):**
   - Groups technologies logically into functional categories (e.g., **Frontend & UI**, **Backend & APIs**, **Database & Tooling**) rather than dumping 14 ungrouped colored icons into a glowing box.
   - Avoid fake percentage skill bars or rating dots.
6. **About & Contact / Footer (`#4B3621` Surface Inverse):**
   - Concise personal engineering note (started web development in 2021, practical problem-solving mindset) and direct contact links (Email, GitHub, LinkedIn, Instagram) with clear focus states.

## 5. Elevation, Shapes & Interaction Rules

- **Elevation:** Flat surfaces (`box-shadow: none`) by default. Structural separation uses `1px` inset hairline shadows (`inset 0 0 0 1px #4B362129`) or `1px` borders (`#4B362129` on light, `#FFFDD029` on dark).
- **Border Radius:**
  - `rounded.sm` (`4px`): small mono tags/chips.
  - `rounded.md` (`8px`): standard buttons (`46px` height).
  - `rounded.lg` (`16px`): large statement CTAs (`76px` height).
  - `rounded.xl` (`24px`): project cards and photography containers.
  - `rounded.full` (`9999px`): language toggle (`EN | ID`) and circular/pill utility controls.
- **Focus & Hover:**
  - Every interactive control must include a visible focus ring: `outline: 2px dashed #4C9A2A; outline-offset: 4px;`.
  - Hover transitions remain subtle (`0.18s–0.25s ease-out`), deepening Espresso (`#3A2919`) or highlighting hairlines (`#4C9A2A` / `#4B362166`) without bouncy or exaggerated animations.

## 6. Do's and Don'ts for OpenCode Implementation

### Do
- Use the defined color tokens (`#FFFDD0`, `#4B3621`, `#4C9A2A`, and their alpha variants) consistently across light and dark sections.
- Keep **all** UI copy, navigation, project descriptions, and experience details synchronized with the active `EN` or `ID` language state.
- Surface **Dewa United** experience and **Selected Work** directly in the page layout.
- Keep typography weights in `320`, `330`, and `400` with `Inter` + `JetBrains Mono` (with clean system fallbacks).

### Don't
- Do **not** revert to dark-navy + bright-neon-green (`#00D084` / `#0B101E`) templates.
- Do **not** add glowing card shadows, gradients, floating hero pills, or typing-cursor gimmicks.
- Do **not** hide primary career experience inside a modal if it belongs in the main page flow.
- Do **not** add fake skill progress bars or unverified metrics.