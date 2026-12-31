---
name: DroidApks
description: Interstellar Native Android Studio & Spatial Apps Showcase
colors:
  primary: "#38bdf8"
  primary-hover: "#7dd3fc"
  accent-emerald: "#34d399"
  accent-violet: "#a78bfa"
  accent-amber: "#fbbf24"
  accent-rose: "#f87171"
  neutral-void: "#060813"
  neutral-surface: "#0b1122"
  neutral-elevated: "#111a33"
  border-subtle: "rgba(255, 255, 255, 0.08)"
  border-highlight: "rgba(147, 197, 253, 0.22)"
  text-primary: "#f8fafc"
  text-secondary: "#cbd5e1"
  text-muted: "#94a3b8"
typography:
  display:
    fontFamily: "'Sora', sans-serif"
    fontSize: "3.8rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Sora', sans-serif"
    fontSize: "2.4rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Sora', sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Spline Sans', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "28px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "36px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#04101e"
    rounded: "{rounded.sm}"
    padding: "13px 26px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.neutral-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "13px 24px"
  button-play-store:
    backgroundColor: "{colors.accent-emerald}"
    textColor: "#04140d"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
---

# Design System: DroidApks

## Overview

**Creative North Star: "The Celestial Hangar & Star Foundry"**

DroidApks is an interstellar indie studio and observatory where published native Android releases exist as active orbital probes in deep celestial space. It discards the flat, generic template of icon-and-card grids in favor of an architectural, telemetry-driven flight deck that pairs 3D spatial orbit visualization with rigorous typographic clarity and frictionless store downloads.

The visual language balances cosmic immersion with surgical precision. Void obsidian grounds and subtle refractive glass boundaries frame production Android apps, while crisp tabular telemetry in JetBrains Mono and bold geometric headings in Sora give the studio an authoritative engineering identity.

**Key Characteristics:**
- Deep obsidian void grounds with organic celestial depth, avoiding artificial grid-line wallpaper.
- Surgical typography pairing: geometric, confident Sora display alongside human-centered Spline Sans and calibrated JetBrains Mono telemetry.
- Tactile flight-deck componentry with subtle refractive perimeter borders (1px) and directional elevation shadows, rejecting zero-offset chromatic glow halos.
- Direct-to-store, frictionless app inspection: every release is one click away from real specs and Google Play installation.

## Colors

The palette is rooted in deep obsidian celestial space, punctuated by high-contrast spectral accents meeting strict WCAG AA contrast standards (≥4.5:1 for body and labels, ≥3:1 for large display elements).

### Primary
- **Supernova Cyan** (`#38bdf8`): Primary action triggers, interactive highlights, active filters, and orbital telemetry beacons. Contrast ratio on void: 4.8:1.

### Secondary
- **Pulsar Emerald** (`#34d399`): Google Play Store action triggers, verified publisher badges, and live system status indicators. Contrast ratio on void: 6.2:1.
- **Star Violet** (`#a78bfa`): Vector tools, creative category tags, and secondary uplink accents. Contrast ratio on void: 5.1:1.
- **Amber Flare** (`#fbbf24`): Game puzzle badges, reflex alerts, and telemetry highlights. Contrast ratio on void: 8.5:1.
- **Rose Engine** (`#f87171`): Endless runner category tags, high-speed alerts. Contrast ratio on void: 4.9:1.

### Neutral
- **Cosmic Void Base** (`#060813`): Global canvas background representing deep interstellar space.
- **Orbital Void Surface** (`#0b1122`): Primary card containers, header bars, and drawer panels.
- **Elevated Flight Deck** (`#111a33`): Interactive button bases, secondary inputs, and spec matrix blocks.
- **Refractive Border Subtle** (`rgba(255, 255, 255, 0.08)`): Perimeter containment for cards and sections.
- **Border Highlight** (`rgba(147, 197, 253, 0.22)`): Hover state feedback and focused container boundaries.
- **Starlight Primary Text** (`#f8fafc`): Primary headlines, titles, and active labels (15.5:1 contrast).
- **Secondary Body Text** (`#cbd5e1`): Descriptive text and app summaries (9.8:1 contrast).
- **Muted Telemetry Text** (`#94a3b8`): Metadata labels, sector tags, and specifications (5.4:1 contrast).

### Named Rules
**The Pure Light Rule.** Text emphasis comes strictly from typographic weight, scale, or high-contrast solid color. Gradient text (`background-clip: text`) is prohibited across all surfaces.

**The Natural Elevation Rule.** Surfaces achieve depth through directional ambient offset shadows and subtle 1px refractive borders. Zero-offset chromatic halo glow shadows are prohibited.

## Typography

**Display Font:** Sora (fallback: -apple-system, BlinkMacSystemFont, sans-serif)
**Body Font:** Spline Sans (fallback: -apple-system, BlinkMacSystemFont, sans-serif)
**Telemetry/Mono Font:** JetBrains Mono (fallback: monospace)

**Character:** Technical, confident, and aerospace-precise. Sora delivers bold, architectural authority without resorting to overused AI typefaces; Spline Sans provides effortless legibility in dense body copy, and JetBrains Mono anchors technical specifications.

### Hierarchy
- **Display** (800 weight, `clamp(2rem, 4.4vw, 3.8rem)`, 1.15 line-height, -0.03em tracking): Hero headline.
- **Headline** (700 weight, `clamp(1.8rem, 3vw, 2.4rem)`, 1.25 line-height, -0.02em tracking): Section headings.
- **Title** (700 weight, 1.3rem, 1.25 line-height, -0.01em tracking): Application and matrix card titles.
- **Body** (400/500 weight, 0.95rem, 1.6 line-height, measure 65–75ch): Application descriptions, feature breakdowns.
- **Label** (600 weight, 0.74rem–0.78rem, 0.04em tracking, uppercase): Telemetry labels, sector badges, package IDs.

### Named Rules
**The No-Kicker Rule.** Section headings speak for themselves. Eyebrow chips, tracked uppercase kickers above headlines, and decorative pills preceding titles are prohibited.

## Layout

The layout follows a responsive 1280px maximum container with fluid 24px–28px gutter padding. Spacing follows an 8px modular baseline with generous vertical separation (88px–96px between primary sections).

On mobile viewports (≤768px), navigation transforms into a full-width translucent command sheet, card grids stack to a single column, and headlines adapt gracefully with balanced line breaking.

## Elevation & Depth

Surfaces are layered with tonal depth rather than heavy physical skeuomorphism:
- Rest: Base surface (`#0b1122`) with 1px subtle border (`rgba(255, 255, 255, 0.08)`) and directional shadow `0 12px 28px -6px rgba(0, 0, 0, 0.55)`.
- Hover/Elevated: Surface elevated (`#111a33` / `rgba(11, 17, 34, 0.78)`) with border highlight (`rgba(147, 197, 253, 0.22)`), `transform: translateY(-4px)`, and shadow `0 20px 36px -8px rgba(0, 0, 0, 0.7)`.

## Shapes

- Rounded corners use a disciplined scale: 4px for micro-badges, 8px for buttons and icons, 14px for matrix cards and specs bars, 20px for app cards, and 28px for modal drawer panels.
- Micro-chamfers and uniform 1px perimeter borders define containers; thick single-side border stripes (left/right/top tabs) are prohibited.

## Components

### Buttons
- **Shape:** Rounded (8px radius).
- **Primary:** Supernova Cyan (`#38bdf8`), dark text (`#04101e`, 12.8:1 contrast), padding 13px 26px.
- **Secondary:** Surface elevated (`#111a33`), border highlight, text `#f8fafc`.
- **Play Store CTA:** Pulsar Emerald (`#34d399`), dark text (`#04140d`, 12.8:1 contrast), padding 12px 24px.
- **Hover:** -1px to -2px vertical lift, enhanced directional elevation, smooth 0.25s transition.

### Cards & Containers
- **Orbital Probe Card:** 20px radius, `#0b1122` background, 28px internal padding, top telemetry bar, app icon with chamfered border, tags row, and action footer.
- **Specifications Bar:** 14px radius, `#03050a` translucent inset, grid layout, JetBrains Mono labels and values.

### Navigation
- Fixed 76px glass header with 16px backdrop blur, brand logo frame, desktop links with cyan underline slide indicator, and direct Google Play store badge. Mobile toggle with animated hamburger indicator.

## Do's and Don'ts

### Do:
- **Do** maintain a minimum contrast ratio of 4.5:1 on all text, including placeholders and telemetry labels.
- **Do** preserve 1-click navigation to official Google Play store links and detailed specification routes.
- **Do** use authentic SVG icons with consistent 2px stroke or solid geometry.
- **Do** style browser surfaces (text selection, scrollbars, focus rings) to match the celestial palette.

### Don't:
- **Don't** use gradient text anywhere on headings, metrics, or cards.
- **Don't** apply zero-offset colored blur halos or neon drop shadows to dark containers.
- **Don't** insert uppercase kicker tags or floating eyebrow chips above headlines.
- **Don't** use generic default typefaces (Inter, Roboto, Plus Jakarta Sans, Syne).
- **Don't** apply thick colored single-edge border stripes (top or side borders > 1px) to cards or modals.
