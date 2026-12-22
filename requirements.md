# Kin OS — Requirements

## Product & Conversion Requirements

1. **Vite + Express Runtime**: Addon-managed Manus Webdev website with `features.server: true` and `features.database: false`. The production build must generate the Vite client in `dist/public` and the Express entrypoint in `dist/index.js`; `pnpm build:static` remains available for static-only visual checks, but live chat requires `pnpm dev` or the production server.
2. **Faithful Visual & Motion Conversion**:
   - Preserve the licensed MotionSites #37 Kin layout, dark palette (`#000`, `#121214`, `#18181a`, `#242428`), lavender (`#c8a9eb`) / golden yellow (`#e2e626`) / cyan (`#7cf8fa`) accents, Geist Pixel Square typography, 60%-smoothed squircles, and progressive bottom blur veil.
   - Preserve the fixed Three.js 60,000-point `.pcd` bust (`Zaghetto.pcd`) with GPGPU liquid wake simulation, bloom post-processing, pointer gaze reactivity, and scroll choreography across Hero → OS framed showcase → Memory → scatter dust → Agents.
   - Repair double-encoded UTF-8 typography from the raw export (`·`, `…`, `⌘S`, `⌘R`, `⌘⌫`, `⌘E`, `⌘K`).
   - Do not use an iframe and do not redesign from scratch.
3. **Centralized Remix Architecture**:
   - Centralize copy, labels, datasets, locale, and modal data in `client/src/config/siteConfig.ts`.
   - Centralize shader color stops, motion tuning, and asset paths in `client/src/config/themeConfig.ts`.
   - Keep `AGENTS.md` at the editable project root (outside `client/public/` and never copied into `dist/public/`), preserving the core remix rule and updating all file/selector anchors to verified refactored paths.
4. **Metadata & Self-Hosted Assets**:
   - Fix placeholder title `new-18` to `Kin OS — The operating system that sees you`.
   - Provide custom Kin 3×3 pixel mark favicon (`/favicon.svg`), Open Graph / Twitter metadata, and project logo metadata (`app.config.ts`).
   - Self-host all assets (`three@0.186.1`, `Zaghetto.pcd`, gallery WebPs, `GeistPixel-Square.woff2`, `GeistPixel-Circle.woff2`, and `Inter` 400/500) with zero fragile third-party CDN dependencies.
   - Exclude ZIP archives, `prompt.md`, and QA screenshots from `client/public/` and `dist/public/`.
5. **Interactive Navigation & Zero Dead Links**:
   - Wire every header/CTA link: `#top` (smooth scroll to top), `#memory` and `#agents` (smooth scroll to section headings), and `#access` (Request Access / Join the waitlist), `#signin` (Sign In), `#status` (System Status) to clean client-side non-transactional interactive demo modals explicitly labeled as interactive demos (no real auth or network submission).
   - Provide interactive `Day / Week / Month` segmented timeline switcher in `#memory` with animated bars, axis labels, and dynamic moment summary.
   - Keep all actions accessible on mobile (`<767px`) via a compact glass menu drawer.
6. **Resilience & Accessibility**:
   - Graceful visual fallback when WebGL is unavailable (no uncaught errors).
   - Full `prefers-reduced-motion: reduce` support across CSS animations, spring physics, widget flight, typing, and counters.
   - Keyboard navigation (Escape to close modals, tablist semantics, focus rings, accessible names).
7. **Real Kin Chat via Qwen**: Provide a server-only `POST /api/chat` proxy to Aliyun DashScope compatible chat completions using model `qwen-plus`; read `DASHSCOPE_API_KEY` only from the server environment, never expose it to the browser or logs, prepend Kin's Simplified Chinese privacy-oriented system prompt, validate 1–12 messages with a 4,000-character per-message limit, and return safe Chinese errors for missing configuration, invalid input, upstream failure, or empty responses. The client must expose this through the `问 Kin` navigation item, OS composer, and accessible `#chat` modal without claiming external actions were completed.
8. **Verification & Deployment**:
   - Pass `pnpm check` (TypeScript), `pnpm lint` (ESLint), and `pnpm build:static` cleanly.
   - Visually verify desktop (`1440×900`), tablet (`820×1180`), and mobile (`390×844`) views in a real browser: zero console/page errors, zero missing assets, zero horizontal overflow, verified `.pcd` point-cloud rendering, `Day/Week/Month` switching, and modal interactions.
   - Save a clean checkpoint to `origin/main`; keep automatic/public deployment disabled unless the user explicitly requests publication.
9. **Simplified Chinese Localization**: Translate all user-facing website copy and interface text into Simplified Chinese, set the document locale to `zh-CN`, and keep internal stable keys unchanged for navigation and dataset logic.
