# KaoinAI Platform Blueprint

## System Overview
KaoinAI Platform is an enterprise marketing, product presentation, and compliance interactive web application for KaoinAI — an AI-enhanced data catalog and autonomous database governance system. Built with React 19, TypeScript, Vite, Tailwind CSS, and Radix UI, the application delivers high-performance landing experiences, interactive ROI calculators, compliance maturity audits (PDPA / MAS TRM / GDPR), and live synthetic SQL sanitization sandboxes.

## Local Interface & Invariants
- `vite.config.ts`: Vite 7 configuration exporting standard configuration object.
  - Invariant: Path alias `@` MUST resolve to `<root>/src`.
  - Invariant: Local dev server runs on port `3000` with base path `/`.
- `tailwind.config.js`: Tailwind theme extensions defining design tokens, CSS variables, and animation keyframes.
- `package.json`: Project manifest defining scripts (`dev`, `build`, `lint`, `preview`) and external dependencies.

## Subdirectories & System Boundaries
- [Source Code (`src`)](./src/README.md) - Application shell, client routing, pages, sections, hooks, and design system components.
  - [UI Primitives (`src/components/ui`)](./src/components/ui/README.md) - Radix UI and Tailwind CSS primitive design system components.
  - [Compound Components (`src/components`)](./src/components/README.md) - Modals, background canvases, and interactive UI widgets.
  - [Hooks (`src/hooks`)](./src/hooks/README.md) - Custom React hooks for responsive breakpoint observation.
  - [Core Utilities (`src/lib`)](./src/lib/README.md) - Shared telemetry tracking, class-name merging, and WhatsApp smart routing.
  - [Pages (`src/pages`)](./src/pages/README.md) - Primary route destinations and legal agreements (Home, Audit, DPA, Blog, Contact, Security).
  - [Page Sections (`src/sections`)](./src/sections/README.md) - Landing page modular sections, calculators, comparison matrices, and navigation.
  - [Static Catalogs (`src/data`)](./src/data/README.md) - Static data schemas, blog article posts, and leadership bios.
- [Desktop Dashboard (`desktop-dashboard`)](./desktop-dashboard/README.md) - Local hardware monitoring, deployment scripts, and headless browser live site verification probes.
- [Utility Scripts (`scripts`)](./scripts/README.md) - Marketing copy audit scripts and verification tools.

## Global Invariants
- Zero Raw Data Ingress/Egress: No client component or build script replicates or transmits customer database schemas or PII to unauthorized external endpoints.
- Single Source of Truth for Navigation & Routing: All application routing is declared declaratively in `src/App.tsx`.
- Type Safety: TypeScript strict mode is enforced across all application components; build must cleanly pass `tsc -b`.

## Global Side Effects
- Telemetry dispatch to Google Analytics 4, PostHog, and Plausible via `src/lib/analytics.ts`.
- Outbound WhatsApp communications routing via `src/lib/whatsapp.ts`.
- Local hardware polling and HTTP metrics exposure on port 7517 via `desktop-dashboard/pc_metrics.py`.

## System Verification
- Run: `npm run build`
