# Core Utilities (`src/lib`)

## Overview
Shared client utilities, analytics tracking adapters, routing helpers, and class-name composition primitives across the KaoinAI platform.

## Interface
- `analytics.ts`:
  - `type EventPayloads`: Strictly typed telemetry schema for user interactions across the application (e.g. `click_cta`, `calculate_roi`, `submit_lead`, `click_whatsapp`, `book_calendar_slot`, etc.).
  - `trackEvent<K extends keyof EventPayloads>(eventName: K, properties: EventPayloads[K]): void`: Multicast event dispatcher sending telemetry to Google Analytics 4 (`window.gtag`), PostHog (`window.posthog.capture`), and Plausible (`window.plausible`), with dev console logging.
- `utils.ts`:
  - `cn(...inputs: ClassValue[]): string`: Merges Tailwind utility classes resolving class conflicts using `clsx` and `tailwind-merge`.
- `whatsapp.ts`:
  - `WHATSAPP_NUMBER`: `'93893043'`
  - `WHATSAPP_FULL_NUMBER`: `'6593893043'`
  - `WHATSAPP_DISPLAY`: `'+65 9389 3043'`
  - `DEFAULT_WHATSAPP_MESSAGE`: `'Hi KaoinAI, I have an enquiry about your AI Data Governance platform.'`
  - `getWhatsAppUrl(customMessage?: string): string`: Computes device-optimized WhatsApp URLs targeting WhatsApp Web on desktop browsers and `api.whatsapp.com` on mobile devices.

## Invariants
- `utils.ts`: `cn` MUST always be used for combining conditional and external class names to prevent CSS specificity collisions.
- `whatsapp.ts`: Phone number is fixed to Singapore country code prefix (`+65 9389 3043` / `6593893043`).
- `analytics.ts`: All events dispatched via `trackEvent` MUST strictly conform to the type definitions in `EventPayloads`.

## Side Effects
- `analytics.ts`: Emits external telemetry payloads to `window.gtag`, `window.posthog`, and `window.plausible` when running in browser environments.
- Outputs debugging telemetry logs to `console.log` when running in Vite development mode (`import.meta.env.DEV`).

## Verification
- Run: `npm run build`
