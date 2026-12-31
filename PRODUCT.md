# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are mobile gamers, Android enthusiasts, and productivity seekers browsing and discovering indie Android games and utilities developed by DroidAPKs / Joory. Secondary audiences include publishers, partners, and advertisers checking publisher credentials (app-ads.txt, compliance, Google Play links).

## Product Purpose

DroidAPKs is a premier indie mobile game and application studio website and catalog. It highlights published Android games (arcade, runners, physics) and utility/finance apps, offering direct links to Google Play, rich screenshots, feature breakdowns, and tech specifications in an interactive, high-craft web showcase.

## Positioning

An immersive, tech-forward indie studio portal that combines rich 3D spatial interactive visuals with frictionless game discovery, instant specs inspection, direct Google Play store access, and transparent publisher compliance.

## Operating Context

Desktop and mobile browsers (Chrome, Safari, Firefox, Edge, Android Chrome). Visitors browse the catalog, inspect screenshots, check app details, verify ad publisher status (app-ads.txt), and install apps via Google Play Store links.

## Capabilities and Constraints

- Dynamic catalog loaded from `apps_data.json` containing 11+ published Android titles.
- Interactive hero experience (Three.js 3D galaxy / spatial elements).
- Direct app routing to standalone detail pages (`details.html?app=<Title>`).
- Screenshot viewing and responsive gallery on details page.
- Direct links to official Google Play Store URLs (`https://play.google.com/store/apps/details?id=...`).
- Fast static performance without heavy frontend build-step requirements (vanilla JS, modern CSS).
- Valid `app-ads.txt` support for ad partner verification and Google AdMob compliance.

## Brand Commitments

- Brand Name: DroidAPKs (Studio entity: Joory / DroidAPKs).
- Tone: Premium indie studio, high-tech, futuristic yet clean, developer-crafted, trustworthy.
- Palette roots: Deep cosmic dark space backdrop, glowing neon cyber accents (cyan `#06b6d4`, violet `#8b5cf6`, emerald `#10b981`), crisp typography.

## Evidence on Hand

- Live 11-app catalog in `apps_data.json` with real package IDs, Google Play URLs, high-res Play Store screenshots, descriptions, and tech tags.
- Verified `app-ads.txt` publisher entries.
- Local high-res icons under `assets/images/apps/`.

## Product Principles

1. **Frictionless App Discovery**: Every game and utility is one click away from Google Play download and detailed specs.
2. **High-Craft Immersion**: 3D interactive hero and smooth micro-interactions that elevate the feel of an indie gaming powerhouse.
3. **Respect Performance & Accessibility**: Fast initial load, fluid 60fps animations, fully responsive from mobile to wide screens.
4. **Authentic Publisher Transparency**: Direct store links, developer credentials, and compliance standards presented cleanly.

## Accessibility & Inclusion

WCAG AA compliant color contrast on all text, readable typography scale, keyboard-navigable links and cards, motion-reduced fallbacks (`prefers-reduced-motion`) for 3D/canvas effects, and mobile-friendly touch targets (min 44x44px).
