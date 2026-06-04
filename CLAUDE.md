# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # dev server at localhost:5173
pnpm build        # tsc -b && vite build (type-check + bundle)
pnpm lint         # eslint
pnpm preview      # preview production build
```

No test suite configured.

## Stack

- **React 19** + **Vite 8** + **TypeScript 6**
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin — no `tailwind.config.js`, configured entirely in `src/index.css` via `@theme inline {}`
- **shadcn/ui** (radix-nova style) — components in `src/components/ui/`, config in `components.json`. Add new components with `npx shadcn@latest add <name> --yes`
- **Framer Motion 12** for all animations
- **React Compiler** enabled via `babel-plugin-react-compiler` — avoid manual `useMemo`/`useCallback` unless compiler can't handle it

## Path Alias

`@/` maps to `src/`. Use it for all internal imports.

## Animation Conventions

All Framer Motion easing uses the shared cubic-bezier from `src/lib/motion.ts`:

```ts
import { ease } from '@/lib/motion'
// ease = [0.22, 1, 0.36, 1] — typed as tuple for FM v12 strict types
```

Always type custom easing as `[number, number, number, number]`, never `number[]` — FM v12 rejects the inferred type.

Scroll reveals: `whileInView` + `viewport={{ once: true, amount: 0.15 }}`. Never re-trigger on scroll up.

## CSS / Design Tokens

Design tokens defined as CSS custom properties in `src/index.css`:

```css
--gold: #C9A84C      /* primary accent — use sparingly */
--gold-light: #E8C97A
--gold-dark: #9B7B32
```

shadcn tokens (`--background`, `--foreground`, `--primary`, etc.) also live in `src/index.css` under `@theme inline {}`. Dark theme is the default — no light mode implemented.

Fonts: **DM Serif Display** (headings, `font-family: 'DM Serif Display, serif'`) + **Geist Variable** (body, via `font-sans`).

## Project Context

This is **Huaca** — a Peruvian restaurant landing page (demo/concept). Single-page, no routing, no backend, no forms are wired up. Pure presentational.

Section order in `App.tsx`: Nav → Hero → Tagline → MenuSection → StorySection → StatsSection → ReservationCTA → Footer.

No real assets — all visuals are inline SVGs and CSS gradients.
