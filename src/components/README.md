# Components (`src/components`)

## Overview
Shared compound components, interactive overlays, marketing widgets, theme controls, and dynamic presentation modules for the KaoinAI platform.

## Interface
- `ThemeToggle.tsx`: `ThemeToggle` - Accessible dark/light mode toggle with smooth Lucide icon transitions and localStorage persistence via `next-themes`.
- `CalendarBookingModal.tsx`: `CalendarBookingModal` - Accessible Radix Dialog modal for 1-on-1 enterprise consultation scheduling, connecting to `src/lib/calendar.ts` and dispatching `trackEvent('book_calendar_slot', ...)`.
- `terminal/TerminalWindow.tsx`: `TerminalWindow` - Unix/macOS styled terminal shell chrome with traffic-light dots, scenario indicator, and mobile-responsive viewport canvas.
- `terminal/AstLineageViewer.tsx`: `AstLineageViewer` - Interactive 4-stage AI Data Governance pipeline engine demonstrating PostgreSQL zero-egress, Snowflake MAS TRM DPIA, and BigQuery living knowledgebase text-to-SQL.
- `AnnouncementBar.tsx`: `AnnouncementBar` - Top-level notification and launch announcement banner.
- `FeatureDetailModal.tsx`: `FeatureDetailModal` - Comprehensive modal viewer for platform capability deep-dives.
- `HorrorStoryBeforeAfter.tsx`: `HorrorStoryBeforeAfter` - Interactive comparison slider highlighting compliance pitfalls vs. KaoinAI automated governance.
- `LeadMagnetModal.tsx`: `LeadMagnetModal` - Lead capture dialog for enterprise reports and whitepapers.
- `TrustedBy.tsx`: `TrustedBy` - Partner and customer logo showcase marquee.
- `WhatsAppButton.tsx`: `WhatsAppButton` - Floating quick-action communication trigger connected to KaoinAI WhatsApp routing.
- Subdirectories:
  - [UI Primitives](./ui/README.md): Atomic design system components built on Radix UI and Tailwind CSS.
- Retired / Deprecated:
  - `AnimatedBackground.tsx` & `ThreeDDataMesh.tsx`: Deprecated and unmounted from active rendering trees to eliminate continuous GPU loops and maximize First Contentful Paint.

## Invariants
- `CalendarBookingModal.tsx`: MUST consume `generateGoogleCalendarUrl` from `@/lib/calendar` to guarantee zero-dependency client-side calendar generation without external script bloat.
- `AstLineageViewer.tsx`: MUST consume typed scenario definitions from `@/data/terminalScenarios` and render all 4 pipeline stages deterministically with `overflow-x-auto` mobile protection.
- `WhatsAppButton.tsx`: Destination URL MUST resolve dynamically via `getWhatsAppUrl(...)` from `@/lib/whatsapp`.
- Modal components MUST encapsulate open/close state via Radix Dialog primitives to ensure accessibility and focus trapping.
- Analytics events MUST be triggered via `trackEvent` from `@/lib/analytics` for key interactions.

## Side Effects
- Emits analytics event tracking payloads via `window.gtag` or console log handlers in `src/lib/analytics.ts`.
- Opens Google Calendar and WhatsApp URLs via `window.open` / anchor navigations.
- Modifies `document.documentElement.classList` (`dark`) via `next-themes`.

## Verification
- Run: `npm run build`
