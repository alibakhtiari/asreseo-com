---
brand: AsreSEO
aesthetic: Neo-Brutalist Wireframe & Acid Yellow
mode: dark
tokens:
  surfaces:
    canvas: "#000000"
    section_alt: "#05070d"
    card: "#0a0e17"
  text:
    primary: "#ffffff"
    secondary: "#cbd5e1"
    muted: "#94a3b8"
  accents:
    primary: "#ccff00"
    primary_hover: "#b8e600"
    primary_foreground: "#000000"
    whatsapp: "#25d366"
    danger: "#f43f5e"
    success: "#34d399"
  typography:
    sans: "Plus Jakarta Sans"
    mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    body_min_px: 12
  radii:
    global: "0px"
  touch_target_min_px: 44
  motion:
    duration_ms: "160-200ms"
    easing: "cubic-bezier(0.22, 1, 0.36, 1)"
---

# AsreSEO Design System (`DESIGN.md`)

## 1. Overview
AsreSEO uses a high-contrast **Neo-Brutalist Wireframe & Acid Yellow** dark interface built on Astro + Tailwind CSS v4. Sharp `0px` radii, architectural borders, and acid-yellow (`#CCFF00`) primary CTAs reflect an engineering-first SEO, GEO, and automation practice.

## 2. Colors
- **Canvas**: `#000000` (primary page background) and `#05070d` (alternating bands).
- **Card Surface**: `#0a0e17` with `rgba(255, 255, 255, 0.15)` borders.
- **Text Hierarchy (WCAG AA Compliant)**:
  - Primary headings and emphasis: `#ffffff` (21:1 on black).
  - Body prose: `#cbd5e1` (`text-slate-300`, 13.5:1 on black).
  - Muted metadata/labels: `#94a3b8` (`text-slate-400`, 7.1:1 on `#0a0e17`). Never use `text-slate-500` or `text-slate-600` for readable text on dark cards.
- **Accent**: `#CCFF00` reserved for primary actions, active states, focus rings (`17.8:1` on black), and key highlights.

## 3. Typography
- **Font Family**: Self-hosted `Plus Jakarta Sans` variable font (`font-display: optional` + metric-matched fallback) for headings and body prose; system monospace strictly for codes, tabular metrics, and compact metadata.
- **Sizing & Wrapping**: Minimum `12px` (`text-xs`) floor across all UI copy. Apply `text-balance` on headings, `text-pretty` on body paragraphs, and `tabular-nums` on numeric metrics.
- **Headlines**: No trailing periods on `<h1>`/`<h2>`/`<h3>`. Avoid decorative eyebrow pills perched above headings.

## 4. Layout
- **Viewport Units**: Use `min-h-dvh` / `svh` rather than `min-h-screen` (`100vh`) to prevent mobile browser chrome clipping.
- **Landmarks**: Every page must render `<main id="main-content">` so the `BaseLayout.astro` skip link functions site-wide.
- **Offscreen Optimization**: Apply `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 600px`) on heavy below-the-fold sections.

## 5. Elevation & Depth
- **Borders**: 1px-2px crisp hairlines (`border-white/15` resting, `border-[#CCFF00]` active/interactive hover).
- **Hard Offset Shadows**: `4px 4px 0px #FFFFFF` on primary acid-yellow buttons and featured containers; `4px 4px 0px #CCFF00` on interactive card hover. Do not stack glassmorphism or blurred glow halos.

## 6. Shapes
- Strictly `0px` (`rounded-none`) across buttons, cards, inputs, badges, and tables.

## 7. Components
- **Buttons (`Button.astro`)**: Minimum `44px` (`min-h-11`) height across all variants (`default`, `sm`, `lg`, `icon`). Always render `<a>` when `href` is supplied, `<button type="button">` otherwise.
- **Forms**: Visible `<label>` elements, standard `autocomplete` tokens, `field-sizing: content` on textareas, per-input red error states (`border-rose-500`, `aria-invalid="true"`, `aria-describedby`), and auto-scroll + focus to the first invalid input on submit.
- **Accordions**: Native HTML `<details name="...">` for exclusive FAQ groups with `interpolate-size: allow-keywords` and zero JS.

## 8. Do's and Don'ts
- **Do**: Ground every metric, case study, and credential in real, verifiable first-party work (GSC, GA4, live platforms, public GitHub repos).
- **Do**: Animate explicit properties (`color`, `background-color`, `border-color`, `transform`) at `160-200ms` with `prefers-reduced-motion` support.
- **Don't**: Use `transition-all`, infinite `animate-pulse`/`animate-ping` dots, `focus:outline-none`, em/en-dashes in generated UI copy, fictional team personas, or unverified compliance badges.
