# Luis María Pérez Duran — Portfolio

Brutalist b&w developer portfolio. JetBrains Mono throughout, single-page scroll,
keyboard-first (⌘K command palette, `/` search, theme toggle).

Built with **Vite + React 18 + TypeScript** and **CSS Modules** — no UI libraries,
no Tailwind, no runtime CSS-in-JS.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

| Command            | What it does                          |
| ------------------ | ------------------------------------- |
| `npm run dev`      | Start the Vite dev server with HMR    |
| `npm run build`    | Type-check and produce a static build |
| `npm run preview`  | Serve the production build locally    |

## Project structure

```
src/
  main.tsx                    Entry point
  App.tsx                     App shell — wires theme + palette + portfolio
  data.ts                     All portfolio content (typed)
  types.ts                    Shared TS types
  hooks/
    useTheme.ts               light/dark with localStorage + system pref
    useScrollSpy.ts           Active section based on IntersectionObserver
    useClock.ts               Live tabular clock (Europe/Madrid)
    useCommandPalette.ts      ⌘K / "/" keybindings + state
  components/
    Portfolio.tsx             Single-page layout host
    Topbar.tsx                Sticky nav with scroll-spy + clock
    Hero.tsx                  100vh intro with meta rail
    Section.tsx               Reusable section header
    Work.tsx                  Project rows (hover-invert)
    Stack.tsx                 Stack table
    Experience.tsx            Job rows
    Notes.tsx                 Writing index
    Contact.tsx               Contact block + social grid
    Marquee.tsx               "available for work" strip
    CommandPalette.tsx        ⌘K palette UI
    ThemeToggle.tsx           Floating theme button (bottom-right)
  styles/
    globals.css               Reset + CSS variables for light/dark
    *.module.css              Per-component CSS Modules
```

## Editing your content

All copy lives in [`src/data.ts`](src/data.ts) — fully typed against
[`src/types.ts`](src/types.ts). Change a project, add a note, swap your
stack — everything propagates.

## Theming

Light/dark is controlled by `[data-theme]` on `<body>` and stored in
`localStorage` under `pf:theme`. The toggle in the bottom-right corner
cycles it; ⌘K → "toggle theme" does the same.

## Keyboard

| Key        | Action                                       |
| ---------- | -------------------------------------------- |
| `⌘K` / `Ctrl+K` | Open command palette                    |
| `/`        | Open search                                  |
| `↑` / `↓`  | Navigate palette items                       |
| `↵`        | Select                                       |
| `Esc`      | Close palette                                |

## Deployment

The build is fully static — drop `dist/` on any static host.

**Vercel / Netlify:** just point at the repo, framework preset = Vite.
**GitHub Pages / Cloudflare Pages:** `npm run build` then publish `dist/`.

## License

MIT — fork it, restyle it, ship your own.
