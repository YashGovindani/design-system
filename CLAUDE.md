# Design System

A reusable shadcn/ui component library built with React, Tailwind CSS v4, and Radix UI.

## Theme Configuration

- **Style**: radix-luma (rounded geometry, soft elevation, breathable layouts)
- **Base color**: zinc (cool neutral with slight blue hue)
- **Theme/Primary color**: indigo (hue ~277 in OKLCH)
- **Chart colors**: indigo gradient palette
- **Icon library**: lucide-react
- **Font**: Inter Variable

## Project Structure

```
design-system/
├── src/
│   ├── components/ui/   # 55 shadcn components (generated via CLI)
│   ├── hooks/           # Custom hooks (use-mobile.ts)
│   ├── lib/utils.ts     # cn() utility (clsx + tailwind-merge)
│   ├── styles/globals.css  # Full theme CSS variables (light + dark)
│   └── index.ts         # Barrel export of all components
├── demo/                # Vite+React demo app showcasing all components
├── dist/                # Built output (ESM/CJS + types + CSS)
├── tsup.config.ts       # Build config
├── components.json      # shadcn CLI config
└── package.json
```

## Key Commands

```bash
pnpm build        # Build package → dist/ (ESM + CJS + types + CSS)
pnpm dev          # Watch mode build
pnpm typecheck    # TypeScript check
pnpm clean        # Remove dist/
pnpm demo         # Run component demo app (localhost:5173)
```

## How to Add New Components

```bash
pnpm dlx shadcn@latest add <component-name>
```

Then add the export to `src/index.ts`.

## How Consumers Use This Package

```bash
# Install from GitHub
pnpm add github:yashg/design-system

# Or from npm (once published)
pnpm add @yashg/design-system
```

In the consuming app's CSS:
```css
@import "@yashg/design-system/globals.css";
@source "../node_modules/@yashg/design-system/dist";
```

In consuming app code:
```tsx
import { Button, Card, Input } from "@yashg/design-system";
```

## Build Output

- `dist/index.js` — ESM bundle
- `dist/index.cjs` — CJS bundle
- `dist/index.d.ts` / `dist/index.d.cts` — TypeScript declarations
- `dist/globals.css` — Full theme CSS (import this in consuming apps)

## Architecture Notes

- Components use `@/` path aliases internally (resolved by tsup via esbuild alias)
- All Radix UI primitives are regular dependencies (bundled into the package)
- `react`, `react-dom`, `tailwindcss` are peer dependencies
- The `"use client"` banner is added to built JS for React Server Components compatibility
- CSS uses OKLCH color space for better perceptual uniformity
- Both light and dark mode themes are included via CSS variables + `.dark` class
- The demo app imports components directly from `../src/` (not from the built package)
