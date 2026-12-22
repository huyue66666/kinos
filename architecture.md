# Kin OS — Architecture & Design

## Project Overview

Remixable Vite + React + TypeScript client with an Express runtime, faithfully converted from the licensed MotionSites #37 Kin bundle (`https://motionsites.ai/design/particle-self`). Hosted as an Addon-managed Manus Webdev project with `features.server: true`, `features.database: false`, the client served from `dist/public`, and the bundled server entrypoint at `dist/index.js`. The server provides the protected DashScope proxy used by Kin's live chat.

## Design System (Preserved from Original MotionSites Composition)

- **Design Movement**: Atmospheric Cyber-Minimalism — dark obsidian canvas (`#000000`), elevated matte-dark glass surfaces, smooth 60%-smoothing squircles, and a live 60,000-point volumetric WebGL point-cloud bust with soft OKLab lavender-to-yellow particle ramps.
- **Core Principles**:
  1. Depth via flat lightness steps (`#121214`, `#18181a`, `#242428`, `#3c3c40`) and translucent backdrop blur — no hard strokes, heavy drop shadows, or neon clutter.
  2. Fluid scroll choreography linking one continuous fixed 3D WebGL stage across Hero, framed light-mode OS showcase, Memory, and Agents.
  3. Tactile spring physics for gaze tracking, liquid wake displacement, and floating glass widget drift, with full `prefers-reduced-motion` and non-WebGL fallbacks.
  4. Centralized content and theme tokens so brand, copy, locale, palette, and assets can be remixed without rewriting layout or shaders.
- **Color Philosophy**: Pure black stage (`#000`) lets the white → lavender (`#c8a9eb`) → golden yellow (`#e2e626`) point-cloud bust remain the primary luminous anchor; a mid-scroll transition to pale grey-lavender (`#e8e5ef`) frames the OS showcase like an active desktop window; cyan (`#7cf8fa`) signals live listening status; coral (`#f0634f`) and steel (`#6f83a2`) complete the accent vocabulary.
- **Layout Paradigm**: Full-viewport fixed WebGL stage (`z-index: 1`) behind alternating asymmetric editorial columns (`#memory` right-aligned at `56vw`, `#agents` left-aligned at `24px`), bridged by a `420vh` scroll-pinned OS stage showcase (`#os`) and a single floating centered compact glass command bar (`.hd`).
- **Signature Elements**: 60,000-point instanced `.pcd` bust with GPGPU liquid wake (`GPUComputationRenderer`) and custom `UnrealBloomPass`; radial-masked `Geist Pixel Square` hero display typography behind the head; 3×3 pixel grid Kin mark (`.mark`); 60%-smoothed SVG clip-path squircles (`data-sq`).
- **Typography System**: `Geist Pixel Square` (and `Geist Pixel Circle` alternate) self-hosted from `client/public/fonts/` for hero display (`HELLO, I'M KIN`) and pixel accents; local `Helvetica Neue` with self-hosted `@fontsource/inter` (400/500) fallback for UI, headings, and tabular-numeral data.
- **Brand Essence**: Kin OS — a private, on-device personal AI operating system that sees you and asks before it acts. Quiet, observant, trustworthy.
- **Wordmark & Logo**: 3×3 pixel grid (`.mark`) brighter at the center cell, mounted inside a concentric `#46464d` squircle tile (`.hd__tile`).
- **Signature Brand Color**: Luminous lavender `#c8a9eb` paired with golden-yellow action highlight `#e2e626`.

## Module Structure

```text
/home/ubuntu/kinos/
├── AGENTS.md                         # Editable remix guide (excluded from dist/public)
├── architecture.md                   # This document
├── requirements.md                   # Product requirements & constraints
├── app.config.ts                     # Platform branding logoUrl
├── assets/images/icon.png            # 512x512 Kin mark icon
├── eslint.config.js                  # ESLint flat config for Kin modules
├── server/
│   ├── qwen.ts                        # Validated server-only DashScope chat proxy
│   └── _core/index.ts                 # Express bootstrap and /api/chat route
└── client/
    ├── index.html                    # Clean metadata, favicon, pre-paint .js hook
    ├── public/
    │   ├── favicon.svg               # 3x3 Kin mark favicon
    │   ├── manus-routes.json         # Route manifest
    │   ├── fonts/
    │   │   ├── GeistPixel-Square.woff2
    │   │   └── GeistPixel-Circle.woff2
    │   └── media/
    │       ├── Zaghetto.pcd          # 60,000-point bust model
    │       ├── gallery-people.webp   # OS gallery image 1
    │       └── gallery-places.webp   # OS gallery image 2
    └── src/
        ├── main.tsx                  # Self-hosted Inter + React entry
        ├── App.tsx                   # Route shell (Home + NotFound)
        ├── index.css                 # Master stylesheet import order
        ├── config/
        │   ├── siteConfig.ts         # Centralized brand, copy, locale, chart & modal data
        │   └── themeConfig.ts        # Centralized shader palette, bloom, motion & asset paths
        ├── styles/
        │   ├── fonts.css             # Self-hosted Geist Pixel @font-face declarations
        │   ├── tokens.css            # Design tokens (--u, surfaces, inks, accents, light mode)
        │   ├── kin.css               # Faithful Kin layout, scroll, header, OS & responsive rules
        │   └── modals.css            # Dark-glass interactive demo modals & WebGL fallback styles
        ├── lib/kin/
        │   ├── tone.ts               # OKLab perceptual color softening
        │   ├── cloud.ts              # Three.js 0.186.1 PCD loader, instanced shader, bloom, WebGL check
        │   ├── liquid.ts             # GPGPU wake & ink simulation via GPUComputationRenderer
        │   ├── cursor.ts             # Spring physics gaze, liquid wake stirring, scroll pose blend
        │   ├── scroll.ts             # Multi-section bust pose & dust scatter choreography
        │   ├── frame.ts              # OS pinned stage shrink, light ground transition, floating widgets
        │   ├── reveal.ts             # Word-split reveals, counters, ticks, parallax depth
        │   ├── squircle.ts           # Smooth 60% squircle clip-path generator
        │   ├── veil.ts               # 6-layer progressive bottom blur veil
        │   └── headerClock.ts        # Live 24h digital clock ticker
        ├── components/kin/
        │   ├── KinHeader.tsx         # Floating glass bar + mobile menu drawer
        │   ├── KinStage.tsx          # Fixed WebGL stage + masked hero title + fallback visual
        │   ├── HeroSection.tsx       # Pinned hero metadata badge & two-tone lead
        │   ├── OsSection.tsx         # Pinned OS showcase with 7 flying glass widgets
        │   ├── MemorySection.tsx     # On-device Memory + Day/Week/Month switcher + encrypted track
        │   ├── AgentsSection.tsx     # Live Agents + Time saved histogram + Golden time ticks
│   └── KinDemoModals.tsx     # Client-side demo modals (#access, #signin, #status, #chat)
        └── pages/
            ├── Home.tsx              # Orchestrates Kin layout, engine lifecycle, routing & modals
            └── NotFound.tsx          # Kin-styled 404 route
```

## Dependencies & Serving

- Express development runtime (`pnpm dev`) serves Vite and the API on port `3000`; `pnpm build` creates `dist/public` plus the bundled `dist/index.js`, and `pnpm start` runs the production server. `pnpm dev:static` and `pnpm build:static` remain available for client-only checks and do not provide live chat.
- `three@0.186.1` bundled directly by Vite (zero external CDN dependency).
- `@fontsource/inter` and local `client/public/fonts/GeistPixel-*.woff2` ensure 100% self-hosted typography.

## Runtime API & Security Boundary

- `GET /api/health` is an unauthenticated readiness endpoint returning `{ "status": "ok" }`.
- `POST /api/chat` accepts `{ "messages": [{ "role": "user" | "assistant", "content": string }] }` and returns the normalized assistant message. The browser calls this same-origin endpoint; it never receives the DashScope credential.
- `server/qwen.ts` reads `DASHSCOPE_API_KEY` at request time, sends the fixed Kin system prompt to `https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions` with `qwen-plus`, limits the conversation to 12 messages and 4,000 characters per message, and emits only safe Chinese error text to clients. Upstream status and generic error diagnostics may be logged, but API keys and user messages are not.
- Webdev stores `DASHSCOPE_API_KEY` as a protected secret. Automatic publication is disabled; pushing the canonical `main` commit saves the checkpoint without publishing it.
