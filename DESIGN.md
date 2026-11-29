---
name: Mostafa Tarek Portfolio
description: Editorial quantitative-research and data-craft portfolio for Junior Data Analyst & Machine Learning candidate Mostafa Tarek.
colors:
  paper-canvas: "oklch(97.2% 0.008 85)"
  paper-surface: "oklch(99.1% 0.004 85)"
  paper-featured: "oklch(98.4% 0.007 248)"
  obsidian-canvas: "oklch(17.5% 0.014 252)"
  obsidian-surface: "oklch(21.2% 0.016 252)"
  specimen-slate: "oklch(20.5% 0.018 250)"
  ink-primary: "oklch(21% 0.016 248)"
  ink-secondary: "oklch(39% 0.016 248)"
  prussian-cobalt: "oklch(45% 0.168 252)"
  verdigris-verify: "oklch(46% 0.135 162)"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.55rem, 5.1vw, 4.45rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    fontFeature: "tabular-nums"
rounded:
  sm: "0.45rem"
  md: "0.75rem"
  lg: "1rem"
spacing:
  sm: "0.5rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "5.5rem"
components:
  button-primary:
    backgroundColor: "{colors.prussian-cobalt}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.md}"
    padding: "0.72rem 1.25rem"
  button-secondary:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0.72rem 1.25rem"
  card-project:
    backgroundColor: "{colors.paper-surface}"
    rounded: "{rounded.lg}"
    padding: "1.75rem"
---

# Design System: Mostafa Tarek Portfolio

## Overview

**Creative North Star: "The Quantitative Monograph"**

This system draws from statistical monographs, econometric working papers, and laboratory forecast notebooks. Instead of dark-neon developer clichés or pure black-and-white minimalism, Light mode grounds the experience in warm mineral rag paper while Dark mode uses calibrated obsidian slate, anchored in the Hero by a high-contrast dark specimen plate displaying verified PJM forecast telemetry.

**Key Characteristics:**
- Tactile OKLCH Light and Dark tokens with zero pure `#000000` or `#ffffff`
- Expressive `Space Grotesk` display type paired with `Source Sans 3` reading prose and `JetBrains Mono` strictly for metrics, dates, and technical tags
- Asymmetric 6-column Bento project architecture with zero orphaned grid cells

## Colors

The palette pairs warm mineral neutrals with Prussian cobalt ink for interactive authority and verdigris for verified telemetry and availability.

### Primary
- **Prussian Cobalt** (`oklch(45% 0.168 252)` light / `oklch(69% 0.142 246)` dark): Primary actions, active filter tabs, scroll progress indicator, and identity lockups.

### Secondary
- **Verdigris Verify** (`oklch(46% 0.135 162)` light / `oklch(73% 0.132 162)` dark): Live availability pulse, verified flagship `0.83% MAPE` highlight, crosshair selection, and clipboard confirmation.

### Neutral
- **Mineral Paper Canvas** (`oklch(97.2% 0.008 85)`): Primary Light mode ground.
- **Nocturnal Obsidian Canvas** (`oklch(17.5% 0.014 252)`): Primary Dark mode ground.
- **Quantitative Specimen Slate** (`oklch(20.5% 0.018 250)` light / `oklch(13.6% 0.015 252)` dark): High-contrast hero specimen anchor plate.

### Named Rules
**The Zero-Extreme Rule.** Never ship `#000000` or `#ffffff` anywhere in surfaces or ink; maintain perceptual warmth in Light mode and restrained luminance in Dark mode.

## Typography

**Display Font:** Space Grotesk (with `system-ui, sans-serif`)
**Body Font:** Source Sans 3 (with `system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, monospace`)

**Character:** Geometric clarity for high-scale thesis statements balanced with humanist readability (`60–65ch` measure) and crisp tabular monospace numerals reserved strictly for data measurements and technical identifiers.

### Hierarchy
- **Display** (700, `clamp(2.55rem, 5.1vw, 4.45rem)`, `1.03`): Hero headline thesis.
- **Headline** (700, `clamp(1.85rem, 3vw, 2.35rem)`, `1.15`): Section titles without decorative eyebrows.
- **Body** (400, `1rem`, `1.6` light / `1.65` dark): Case-study narratives and timeline bullets capped at `65ch`.
- **Label** (500, `0.75rem`, `tabular-nums`): `JetBrains Mono` evaluation metrics, dates, and technical stack tags.

### Named Rules
**The Strict Telemetry Rule.** Reserve `JetBrains Mono` exclusively for evaluation metrics, dates, contact telemetry, and stack tags — never as decorative styling on prose headings.

## Layout

A centered `72rem` (`max-w-6xl`) editorial container alternates between an asymmetric 12-column Hero spread, a dynamic 6-column Bento case-study grid (`6`, `3+3`, `6+3+3`, or `6 / 3+3 / 6` depending on filter count), 2-column Skill matrices, a 4/8-split chronological timeline, and a 3-column certification row.

## Elevation & Depth

Elevation relies primarily on `1px` architectural hairlines and tonal surface contrast (`--bg-surface` vs `--bg-surface-featured` vs `--specimen-bg`), supplemented by subtle ambient shadows on hover (`translateY(-3px)` acting on the inner `.project-card-surface`).

## Shapes

Cards use disciplined `1rem` (`16px`) outer radii, nested metric containers use `0.75rem` (`12px`), and technical chips use `0.45rem` (`7px`) with `1px` full perimeter borders.

## Components

### Buttons
- **Shape:** `0.75rem` (`12px`) rounded rectangle.
- **Primary:** Prussian Cobalt fill, `0.72rem 1.25rem` padding, subtle `-1px` vertical lift on hover.
- **Secondary:** Crisp `1px` strong border on surface paper, darkening border and muting surface on hover.

### Cards / Containers
- **Corner Style:** `1rem` (`16px`).
- **Border:** `1px solid var(--border-subtle)` (`--border-strong` for flagship featured plate).

## Do's and Don'ts

### Do:
- **Do** keep all metrics, dates, coursework, and URLs grounded verbatim in `Mostafa_Tarek_CV.pdf`.
- **Do** honor `prefers-reduced-motion` and pause ambient pulses when `document.hidden` is true.

### Don't:
- **Don't** use Inter, Roboto, purple-to-blue gradients, emoji icons, eyebrow labels above section headings, or one-sided accent borders on cards.
