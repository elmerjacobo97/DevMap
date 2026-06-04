# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes date + "Do instead".

## Execution & Validation (Highest Priority)

1. **[2026-06-04] Framer Motion v12 — `ease` arrays must be typed as tuples**
   The TS type for `ease` is `Easing`, which accepts `[number, number, number, number]` tuple but NOT inferred `number[]`. A plain `[0.22, 1, 0.36, 1]` in a variant object will fail type-check.
   Do instead: export `const ease: [number, number, number, number] = [...]` from `src/lib/motion.ts` and import it into every component.

2. **[2026-06-04] Framer Motion v12 — `letterSpacing` is not animatable via variants**
   `letterSpacing` is not in `TargetAndTransition` in FM v12. Using it inside a variant's `visible` object causes a TS2322 type error.
   Do instead: set `letterSpacing` as a static `style` prop; animate `opacity`/`y`/`x`/`scale` only.

3. **[2026-06-04] `pnpm run build` = `tsc -b && vite build`**
   TS errors block the build entirely. Always run this as the final check before delivering.
   Do instead: run `pnpm run build` and fix all TS errors before finishing.

## Stack & Tooling

1. **[2026-06-04] Stack: React 19 + Vite 8 + Tailwind v4 + shadcn/ui + Framer Motion 12**
   Tailwind v4 uses `@theme inline {}` for token mapping, not `tailwind.config.js`.
   Do instead: add design tokens as CSS custom properties in `:root` and map in `@theme inline`.

2. **[2026-06-04] Font imports: `@fontsource-variable/geist` + `@fontsource/dm-serif-display`**
   Both fonts imported in `src/index.css`. Geist = body/UI. DM Serif Display = headings.
   Do instead: reference headings with `fontFamily: 'DM Serif Display, serif'` inline or via `.font-display` utility.

3. **[2026-06-04] `src/lib/motion.ts` holds shared animation constants**
   Do instead: import `ease` from `@/lib/motion` in every component instead of re-declaring.

## Design Tokens

1. **[2026-06-04] Background: `#0a0804`, gold accent: `#C9A84C` (var `--gold`)**
   Borders: `rgba(255,255,255,0.07–0.08)`. Never hard-code hex in components — use CSS vars.
   Do instead: `style={{ borderColor: 'rgba(255,255,255,0.07)' }}` or `border-gold` utility.

## User Directives

1. **[2026-06-04] Project is Huaca restaurant landing — all copy in Spanish**
   Do instead: keep all UI strings in Spanish; no lorem ipsum.

2. **[2026-06-04] Animations: Stripe-level moderate — whileInView once, viewport amount 0.15**
   Do instead: `viewport={{ once: true, amount: 0.15 }}` on all scroll-triggered motion components.
