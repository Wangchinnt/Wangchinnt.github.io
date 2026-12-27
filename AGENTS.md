# AGENTS.md — Portfolio (Ta Quang Chien)

## Project

Single-page React portfolio (Vite + React 18). Deployed at https://wangchinnt.github.io/ via GitHub Actions.

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |

## Project structure

```
src/
├── components/     One per section (Navbar, Hero, About, Skills, Projects, Experience, Honors, Contact, Footer)
├── context/        ThemeContext (dark/light), I18nContext (EN/VI)
├── i18n/           en.json, vi.json — edit to change all text
├── assets/         pixel/ (artwork), fonts/ (WOFF2)
└── styles/         fonts.css (@font-face), global.css (CSS variables + base)
```

## Workflow

- **Edit text**: update `src/i18n/en.json` and `src/i18n/vi.json`
- **Edit content/structure**: edit the component in `src/components/`
- **Add section**: create a new component, import it in `App.jsx`
- **Swap hero portrait**: replace `src/assets/pixel/portrait.png` (night) and `portrait-day.png`
- **CV file**: place `TaQuangChien_CV.pdf` in `public/`

## Deployment

GitHub Actions workflow in `.github/workflows/deploy.yml`. On push to `main`:
1. `npm ci && npm run build`
2. Uploads `dist/` to GitHub Pages

Repo must be named `Wangchinnt.github.io` and Pages source set to "GitHub Actions" in repo settings.

## Visual language: The Pixel Research Lab

Isometric 2.5D pixel art, cozy-futuristic. Palette: deep navy, slate blue, teal, sage, warm amber, coral, cream (no neon purple/pink).

- **Pixel art** lives in `src/assets/pixel/`, saved at 1x and scaled only by whole numbers with `image-rendering: pixelated`.
- **Hero artwork** — `src/components/LabScene.jsx`: full-bleed Taipei backdrop + research room. Dark theme = rainy night, light theme = morning. `--px` in `.lab-scene` is the size of one art pixel (2px desktop, 1px mobile, 1.5px on short laptops, 3px on very large screens). From 1200px wide the intro panel and the room share one screen-high stage (`.hero` in `global.css`); below that they stack. `--bg` must equal the top colour of `city-*.png`.
- **Frames** — `.px-frame`, `.px-btn`, `.px-chip` in `global.css` (stepped corners from box-shadow). Set `--px-line` to change the outline colour. No `border-radius`.
- **Icons** — `src/components/PixelIcon.jsx`, bitmaps written as strings.
- **Fonts** — Pixelify Sans (name, Latin only), VT323 (badges and headings, has Vietnamese), Inter (body), JetBrains Mono (metadata).

## Fun effects

Toggle in navbar (✦ Fun / ✦ Off), persisted to localStorage. Combines:
- **Sparkle trail** — colored squares follow the mouse cursor, fade out on animation end
- **Floating motes** — small pixel squares drift slowly behind the content
- **Hero loop, rain and drone** — still images are used when Fun is off or the visitor prefers reduced motion

Sparkles and motes are managed by `src/components/FunEffects.jsx` via DOM API (no state overhead).

## Companion

`src/components/Companion.jsx` — Poco, a small lab robot fixed bottom-right (sprite strip `poco-strip.png`, 6 frames). Uses `IntersectionObserver` to detect active section and shows a speech bubble with contextual comment (EN/VI via i18n, key `companion`). 400ms debounce prevents flicker. Toggled together with Fun mode, hidden below 1200px.

## Animations

- **Hero**: `fadeUp` entrance + gradient `shimmer` on name (4s loop)
- **About / Skills / Projects / Experience / Honors / Contact**: scroll-triggered `fadeUpSlide` via `IntersectionObserver` (`src/hooks/useInView.js`)
- **Skills tags**: staggered entrance (delay per item)
- **Project cards**: staggered + hover lift (`translateY(-3px)` + frame colour)
- **Buttons**: hover lift + underline accent
- **Chips/badges**: hover scale + border accent
- **Contact inputs**: focus accent border
- **Social links**: hover accent color
- `html { scroll-behavior: smooth; }`

## Conventions

- All styling via inline `style` props + CSS variables from `global.css`. No CSS modules.
- Theme toggle reads/writes `document.documentElement` `data-theme` attribute + `localStorage`.
- I18n: plain JSON files loaded via React Context. No react-i18next dependency.
- SVG icons are embedded inline in components (no icon library).
