# Component provenance

Only selected component source is bundled. No entire UI library, animation runtime,
Next.js, Radix, WebGL renderer, icon library or router is installed.

## Glass UI — Crenspire Technologies

Source: https://github.com/crenspire/glass-ui
Revision: e74f533689525b60f28aab1c370ee44416dc508f

`src/components/vendor.tsx` now delegates GlassCard to the shared optical components
in `src/components/liquid/LiquidGlass.tsx`. `material.ts` and `liquid-filters.tsx`
are the original Glass UI material API and SVG edge-lens component (the material
utility import is replaced by a local class joiner). The provider omits Next.js
theme dependencies and refracts the live DOM through SVG rather than replacing
the website's backgrounds with a full-viewport WebGL wallpaper canvas.

Size-aware convex normal maps extend the upstream SVG lens using the rounded
rectangle distance field and curved bezel falloff from `lib/liquid-glass/engine.ts`.
The original source files and stylesheet are archived in `third-party/glass-ui-liquid/`.
Reflections, dynamic pointer highlights, readability treatments and browser fallbacks
are integrated in one project-specific material stylesheet. No Next.js or WebGL
dependency is installed.

The upstream README explicitly declares MIT. There is no standalone LICENSE file
at that revision. The original README and selected source are retained under
`third-party/`. Attribution and MIT terms also ship in `public/THIRD_PARTY_NOTICES.txt`.

## Velora UI — Aigars Silkalns / Colorlib

Source: https://github.com/ColorlibHQ/velora-ui
Revision: 2db06124f44196264d89354cba1a8013ea151066
License: MIT; Copyright (c) 2026 Aigars Silkalns

`src/components/vendor.tsx` adapts `BentoGrid` from
`src/components/velora/`. Only BentoGrid is imported from the bento file;
the unused BentoCard/icon dependency is omitted. The previous SpotlightCard is
replaced by the shared optical LiquidCard. Its source remains archived for the
earlier implementation history. A local class joiner replaces the project-specific
utility import. Full upstream source and license are archived in `third-party/`.

## 21st community glassmorphism collection

Reviewed: https://www.21st.sh/community/components/s/glassmorphism
Selected reference: https://www.21st.sh/@gughigug/components/liquid-glass-navbar
Author: Guglielmo Giannattasio. The item page declares MIT in its structured data
and visible license label. Its public page supplied a demo usage snippet, not
the implementation; the standard source registry request returned HTTP error.
No 21st implementation was copied or bundled. The project's floating navbar is
an accessible adaptation of its own existing navigation, styled with CSS glass.

## Existing business assets and fonts

All original business photographs, logos, text and translations are retained
without asserting any new rights to them. Google Fonts are loaded from their
hosted stylesheet with system fallbacks; font files are not redistributed.


## Lucide Icons

`lucide-react` 1.88.0 supplies the tree-shaken service, contact and language-selector icons. Source: https://github.com/lucide-icons/lucide . ISC license. The package license is included in `node_modules/lucide-react/LICENSE` and the project lockfile records the exact version.
