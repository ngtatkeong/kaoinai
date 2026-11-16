# Source Root (`src`)

## Overview
Application source root for the KaoinAI marketing platform. Implements application bootstrap, client-side routing, SEO metadata injection, layout structuring, and core UI composition using React 19, React Router, and Tailwind CSS.

## Interface
- `main.tsx`: Application entry point mounting `<App />` wrapped in `<StrictMode>` and `<BrowserRouter>` to DOM root `#root`.
- `App.tsx`: `App` - Central application shell defining route tree, lazy-loaded page boundaries, `ScrollToHash` anchor navigation, and `RouteSeo` metadata synchronization.
- Subdirectories:
  - [Components](./components/README.md): Shared compound components, modals, and [UI Primitives](./components/ui/README.md).
  - [Data](./data/README.md): Static content catalogs, feature matrices, and blog publications.
  - [Hooks](./hooks/README.md): Custom responsive observer and window hooks.
  - [Lib](./lib/README.md): Core telemetry tracking, utility functions, and WhatsApp router.
  - [Pages](./pages/README.md): Top-level route components and legal/product views.
  - [Sections](./sections/README.md): Reusable landing page sections, calculators, and navigation bars.

## Invariants
- Route navigation MUST trigger `RouteSeo` to synchronize `<title>` and `<meta name="description">` tags matching the active path.
- Deep-linked hash targets (`#<id>`) MUST be smoothly scrolled with header height offset compensation via `ScrollToHash`.
- Heavy page routes (`Contact`, `AuditPage`, `WhoAreWe`) MUST be loaded via `React.lazy` and wrapped in `<Suspense>`.

## Side Effects
- Mounts React virtual DOM to `document.getElementById('root')`.
- Mutates `document.title`, meta tags, and browser window scroll position on navigation.

## Verification
- Run: `npm run build`
