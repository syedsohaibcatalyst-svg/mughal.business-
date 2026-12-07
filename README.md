# AL Mughal Associates — Architectural Liquid Glass

React 19, Vite, TypeScript and Tailwind CSS v4 migration. Original website remains
unchanged in the sibling `AL_Mughal_Associates_Two_Page_Website (22)` directory.

## Run

Use Node.js 22.12+ or 24 LTS, npm and Python 3 for the optional migration check.

```powershell
npm ci
npm run dev
npm run build
npm run preview
npm run check:content
```

Deploy only `dist/`. The production preview is normally http://127.0.0.1:4173/.
Source code requires Vite; opening index.html directly from disk will not run React.

## Preserved behavior

- Home: `/`, `/index.html`.
- Company profile: `/profile.html`, `/profile`, `/profile/`.
- All original section IDs, navigation, telephone and mailto links.
- English/Urdu, local language preference and RTL layout.
- All main/footer text, project statuses, business branding and image files.
- Mobile menu, Escape/outside/focus dismissal, compact floating header.
- Mobile Netlify badge overlap rule.

Netlify aliases are in `public/_redirects`. On another host, rewrite `/profile`
and `/profile/` to `/profile.html` without changing the browser URL.

## Implementation

`src/content/pages.json` contains the original pages as semantic content nodes.
`Content` in `src/main.tsx` renders these as React elements, replacing service,
gallery and contact containers with the selected UI components. No raw HTML is
injected. Edit this data to change website copy; CSS and React components handle
presentation independently.

`scripts/migrate-content.py` is the one-time migration utility; running it without
`--check` overwrites the content snapshot with the sibling original website.
`--check` verifies exact content, navigation, translations, image hashes and that
the original files remain unchanged, against `migration-manifest.json`.

The optical layer uses Glass UI's original `liquidProps` material API and
`LiquidFilters` SVG edge lens. Size-aware rounded-rectangle normal maps use the
upstream shader's curved bezel falloff to displace the actual DOM backdrop.
Project-card lenses sit above the original photographs. Pointer-driven reflections,
curved rims and press deformation are shared across links, cards, dropdowns and
panels; design tokens are in `src/components/liquid/liquid.css`.

SVG backdrop filters run in compatible Chromium browsers. Other browsers retain
the CSS material fallback. Reduced transparency disables optical filters and uses
legible opaque surfaces; reduced motion disables press movement and pointer tracking.
No WebGL/animation dependency or continuous rendering loop was added. The custom
language combobox retains English/Urdu, RTL, keyboard selection and dismissal.

## Reused source and licenses

See `THIRD_PARTY_NOTICES.md` and `third-party/` for sources, fixed revisions,
adaptations, license evidence and the 21st source-registry limitation. The license
notices also ship with the production output.

## Verification

Production build and TypeScript check; exact content/assets migration check;
browser checks at 320px, 390px, 768px and 1440px; English/Urdu switching and saved
preference; mobile menu targets and Escape; legacy profile navigation; image
loading; browser console errors. Local verification does not publish to Netlify.
