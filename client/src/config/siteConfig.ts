import { themeConfig } from "./themeConfig";

export type MemoryRangeKey = "Day" | "Week" | "Month";

export type ModalId = "access" | "signin" | "status";

export interface BarDataset {
  values: readonly number[];
  axis: readonly string[];
  now: number;
  keptCount: number;
  forgottenCount: number;
}

export interface ShortcutChip {
  label: string;
  kbd?: string;
}

export interface GalleryCardItem {
  id: "people" | "places";
  className: string;
  src: string;
  alt: string;
  caption: string;
  count: string;
  at: number;
  drift: number;
}

export interface StatusSubsystem {
  name: string;
  state: string;
  detail: string;
  tone: "live" | "lavender" | "quiet";
}

export const siteConfig = {
  locale: {
    lang: "en",
    dir: "ltr" as "ltr" | "rtl",
    clockLocale: "en-GB",
    numberLocale: "en-US",
  },
  meta: {
    title: "Kin OS — The operating system that sees you",
    description:
      "Kin is the operating system that sees you. Private on-device memory and live agents that ask before they act.",
    brandName: "Kin OS",
  },
  header: {
    homeLabel: "Kin OS",
    statusLabel: "Kin is listening",
    navLabel: "Sections",
    mobileMenuLabel: "Open navigation menu",
    mobileMenuCloseLabel: "Close navigation menu",
    navLinks: [
      { id: "status", label: "Status", href: "#status", action: "modal" as const, modal: "status" as ModalId },
      { id: "agents", label: "Agents", href: "#agents", action: "scroll" as const },
      { id: "memory", label: "Memory", href: "#memory", action: "scroll" as const },
    ],
    signInLabel: "Sign in",
    signInHref: "#signin",
    ctaLabel: "Join the waitlist",
    ctaHref: "#access",
  },
  hero: {
    srHeading: "Hello, I'm Kin",
    pixelTitleLines: ["Hello,", "I'm Kin"] as const,
    badge: "Private beta",
    meta: "Kin OS 0.9 · on-device memory",
    leadLine1: "Kin is the operating system",
    leadLine2: "that sees you.",
    leadSecondary: "It asks before it acts.",
  },
  os: {
    srHeading: "Everything around you, in one quiet place.",
    frameBadge: "Kin OS",
    frameTitlePrimary: "Everything around you,",
    frameTitleSecondary: "in one quiet place.",
    gallery: [
      {
        id: "people",
        className: "ow--img-b",
        src: themeConfig.assets.galleryPeopleUrl,
        alt: "Portrait study stored in People gallery",
        caption: "People",
        count: "4",
        at: 0.42,
        drift: 12,
      },
      {
        id: "places",
        className: "ow--img-c",
        src: themeConfig.assets.galleryPlacesUrl,
        alt: "Highland stream landscape stored in Places gallery",
        caption: "Places",
        count: "9",
        at: 0.48,
        drift: 16,
      },
    ] satisfies readonly GalleryCardItem[],
    addImageLabel: "Add image",
    toolbarChips: [
      { label: "Summarize", kbd: "⌘S" },
      { label: "Rewrite", kbd: "⌘R" },
      { label: "Later", kbd: "L" },
    ] satisfies readonly ShortcutChip[],
    focusChart: {
      title: "Focus this week",
      delta: "+12%",
      bars: [46, 62, 34, 28, 74, 58, 66] as readonly number[],
      nowIndex: 6,
      axisStart: "Thu",
      axisEnd: "Now",
    },
    composer: {
      placeholder: "Ask Kin anything…",
      typedPrompt: "Move my 3 pm with Ana to Friday and tell her why it moved.",
      chips: ["Image", "Doc"] as readonly string[],
    },
    toastText: "Done. Ana has the new time.",
  },
  memory: {
    badge: "On-device",
    eyebrow: "Memory",
    titlePrimary: "Kin remembers, so you don't have to.",
    titleSecondary: "Everything it keeps stays on your device.",
    body: "The people, places and promises you'd want a friend to remember, held where only you can reach them.",
    chips: [
      { label: "People" },
      { label: "Places" },
      { label: "Promises" },
      { label: "Preferences" },
    ] satisfies readonly ShortcutChip[],
    rememberedPanel: {
      title: "Remembered",
      rangeAriaLabel: "Range",
      defaultRange: "Week" as MemoryRangeKey,
      ranges: ["Day", "Week", "Month"] as readonly MemoryRangeKey[],
      nowLabel: "Now",
      keptSuffix: "moments kept",
      forgottenSuffix: "forgotten on request",
      datasets: {
        Day: {
          values: [14, 22, 46, 38, 18, 26, 58, 44, 30, 62, 40, 72],
          axis: ["8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "Now"],
          now: 11,
          keptCount: 48,
          forgottenCount: 9,
        },
        Week: {
          values: [48, 62, 30, 24, 70, 56, 66],
          axis: ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Now"],
          now: 6,
          keptCount: 1204,
          forgottenCount: 312,
        },
        Month: {
          values: [
            34, 52, 28, 61, 44, 22, 57, 70, 38, 26, 49, 63, 31, 55, 72,
            40, 24, 58, 66, 35, 47, 69, 29, 53, 74, 42, 36, 60, 51, 68,
          ],
          axis: ["Sep 22", "Sep 29", "Oct 6", "Oct 13", "Now"],
          now: 29,
          keptCount: 4892,
          forgottenCount: 1140,
        },
      } satisfies Record<MemoryRangeKey, BarDataset>,
    },
    storagePanel: {
      title: "Where it lives",
      badge: "Encrypted",
      devicePercent: 100,
      deviceLabel: "On this device · 100%",
      cloudLabel: "Cloud · 0%",
      chips: [
        { label: "Forget anytime", kbd: "⌘⌫" },
        { label: "Export", kbd: "⌘E" },
      ] satisfies readonly ShortcutChip[],
    },
  },
  agents: {
    badge: "Live",
    eyebrow: "Agents",
    titlePrimary: "It acts for you.",
    titleSecondary: "And it asks before it does.",
    body: "Agents take the busywork, from the inbox to the calendar to errands, and stop at anything that's yours to decide.",
    chips: [
      { label: "Ask Kin", kbd: "⌘K" },
      { label: "Summarize", kbd: "⌘S" },
      { label: "Later", kbd: "L" },
    ] satisfies readonly ShortcutChip[],
    timeSavedPanel: {
      title: "Time saved today",
      minutesCount: 134,
      initialFormatted: "2 h 14 m",
      values: [
        10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 84, 10, 10, 10, 10, 24,
        24, 24, 66, 40, 10, 10, 10, 52, 10, 92, 30, 10, 10, 48, 64,
      ] as readonly number[],
      axis: ["6 AM", "8 AM", "10 AM", "12 PM", "2 PM", "Now"] as readonly string[],
      now: 30,
      handledCount: 3240,
      noteSuffix: "handled this week · 3 waiting for you",
    },
    goldenTimePanel: {
      title: "Golden time",
      badge: "Needs you · 3",
      percentCount: 78,
      statLabel: "handled while you focused",
      totalTicks: 48,
      litTicks: 37,
      note: "22% needed you · they wait for you at 9:30",
    },
  },
  modals: {
    demoNoticeBadge: "Interactive demo",
    closeLabel: "Close dialog",
    access: {
      title: "Request private beta access",
      subtitle: "Kin OS 0.9 rolls out in quiet hardware-verified waves.",
      demoDisclaimer:
        "Interactive demo only — nothing is transmitted, stored, or subscribed.",
      emailLabel: "Work or personal email",
      emailPlaceholder: "you@domain.example",
      focusLabel: "What should Kin help guard first?",
      focusOptions: [
        "Calendar & promises",
        "Inbox triage",
        "Private on-device memory",
      ] as readonly string[],
      submitLabel: "Preview waitlist pass",
      confirmedTitle: "Demo pass reserved",
      confirmedBody:
        "Simulated position #4,182 in the Kin OS 0.9 private beta queue. No email was sent or stored.",
      resetLabel: "Try another entry",
    },
    signin: {
      title: "Sign in to Kin OS",
      subtitle: "Unlock your local enclave with a passkey or device key.",
      demoDisclaimer:
        "Interactive demo only — no real authentication or account lookup occurs.",
      handleLabel: "Device handle or email",
      handlePlaceholder: "kin.local · alex",
      passkeyLabel: "Simulate passkey unlock",
      unlockedTitle: "Local enclave unlocked (demo)",
      unlockedBody:
        "Simulated local session active for this preview tab only. Zero cloud tokens issued.",
      enclaveMeta: "Key fingerprint · 9F4A·C8E2 · On-device only",
      lockLabel: "Lock demo session",
    },
    status: {
      title: "System status",
      subtitle: "Local Kin OS 0.9 runtime and renderer telemetry.",
      demoDisclaimer:
        "Interactive demo — simulated local OS telemetry plus live browser renderer state.",
      jumpHeading: "Jump to section",
      jumpLinks: [
        { label: "Top · Hero", href: "#top" },
        { label: "OS Frame", href: "#os" },
        { label: "On-device Memory", href: "#memory" },
        { label: "Live Agents", href: "#agents" },
      ] as readonly { label: string; href: string }[],
      subsystems: [
        {
          name: "On-device Memory Enclave",
          state: "Operational",
          detail: "Encrypted local index · 0% cloud sync",
          tone: "lavender",
        },
        {
          name: "Live Agent Guardrails",
          state: "Listening",
          detail: "Ask-before-acting policy · 3 pending review",
          tone: "live",
        },
        {
          name: "Voice & Context Bus",
          state: "Standby",
          detail: "Local inference ready · 14 ms wake latency",
          tone: "quiet",
        },
      ] satisfies readonly StatusSubsystem[],
    },
  },
} as const;
