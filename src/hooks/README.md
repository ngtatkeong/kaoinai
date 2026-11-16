# Hooks (`src/hooks`)

## Overview
Custom React hooks encapsulating responsive layout detection and browser runtime observers for components.

## Interface
- `use-mobile.ts`: `useIsMobile(): boolean` - Reactive hook detecting whether the current browser viewport is below the mobile threshold (`768px`).

## Invariants
- `use-mobile.ts`: `MOBILE_BREAKPOINT` is fixed at `768px`.
- Returns `false` on initial undefined state and updates synchronously on window resize / media query change.
- Media query listener cleanup MUST be performed in `useEffect` return handler via `mql.removeEventListener("change", onChange)`.

## Side Effects
- Attaches and detaches a viewport resize listener using `window.matchMedia`.

## Verification
- Run: `npm run build`
