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
├── assets/         profile.jpg, fonts/ (Inter + JetBrains Mono WOFF2)
└── styles/         fonts.css (@font-face), global.css (CSS variables + base)
```

## Workflow

- **Edit text**: update `src/i18n/en.json` and `src/i18n/vi.json`
- **Edit content/structure**: edit the component in `src/components/`
- **Add section**: create a new component, import it in `App.jsx`
- **Swap profile photo**: replace `src/assets/profile.jpg`
- **CV file**: place `TaQuangChien_CV.pdf` in `public/`

## Deployment

GitHub Actions workflow in `.github/workflows/deploy.yml`. On push to `main`:
1. `npm ci && npm run build`
2. Uploads `dist/` to GitHub Pages

Repo must be named `Wangchinnt.github.io` and Pages source set to "GitHub Actions" in repo settings.

## Fun effects

Toggle in navbar (✦ Fun / ✦ Off), persisted to localStorage. Combines:
- **Sparkle trail** — colored dots follow the mouse cursor, fade out on animation end
- **Floating blobs** — 5 blurred gradient circles drift slowly in the background

Both managed by `src/components/FunEffects.jsx` via DOM API (no state overhead).

## Baymax companion

`src/components/Baymax.jsx` — fixed bottom-left SVG buddy (red). Uses `IntersectionObserver` to detect active section and shows a speech bubble with contextual comment (EN/VI via i18n). Idle bounce animation. 400ms debounce prevents flicker. Toggled together with Fun mode.

## Animations

- **Hero**: `fadeUp` entrance + gradient `shimmer` on name (4s loop)
- **About / Skills / Projects / Experience / Honors / Contact**: scroll-triggered `fadeUpSlide` via `IntersectionObserver` (`src/hooks/useInView.js`)
- **Skills tags**: staggered entrance (delay per item)
- **Project cards**: staggered + hover lift (`translateY(-3px)` + shadow)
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
