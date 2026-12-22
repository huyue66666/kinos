import { themeConfig } from "./themeConfig";

export type MemoryRangeKey = "Day" | "Week" | "Month";

export type ModalId = "access" | "signin" | "status" | "chat";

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
    lang: "zh-CN",
    dir: "ltr" as "ltr" | "rtl",
    clockLocale: "zh-CN",
    numberLocale: "zh-CN",
  },
  meta: {
    title: "Kin — 私人 AI 操作系统",
    description:
      "Kin 是一套看见你的私人操作系统。设备端私密记忆与实时智能代理，在行动前先征得你的同意。",
    brandName: "Kin",
  },
  header: {
    homeLabel: "Kin",
    statusLabel: "Kin 正在聆听",
    navLabel: "页面区块",
    mobileMenuLabel: "打开导航菜单",
    mobileMenuCloseLabel: "关闭导航菜单",
    navLinks: [
      { id: "status", label: "状态", href: "#status", action: "modal" as const, modal: "status" as ModalId },
      { id: "chat", label: "问 Kin", href: "#chat", action: "modal" as const, modal: "chat" as ModalId },
      { id: "agents", label: "代理", href: "#agents", action: "scroll" as const },
      { id: "memory", label: "记忆", href: "#memory", action: "scroll" as const },
    ],
    signInLabel: "登录",
    signInHref: "#signin",
    ctaLabel: "加入候补名单",
    ctaHref: "#access",
  },
  hero: {
    srHeading: "你好，我是 Kin",
    pixelTitleLines: ["你好，", "我是 Kin"] as const,
    badge: "私测版",
    meta: "Kin OS 0.9 · 设备端记忆",
    leadLine1: "Kin 是你的私人操作系统",
    leadLine2: "看见你的一切。",
    leadSecondary: "行动前先征得你的同意。",
  },
  os: {
    srHeading: "把你周围的一切，安静地放在一个地方。",
    frameBadge: "Kin OS",
    frameTitlePrimary: "把你周围的一切，",
    frameTitleSecondary: "安静地放在一个地方。",
    gallery: [
      {
        id: "people",
        className: "ow--img-b",
        src: themeConfig.assets.galleryPeopleUrl,
        alt: "存储在人物图库中的肖像照片",
        caption: "人物",
        count: "4",
        at: 0.42,
        drift: 12,
      },
      {
        id: "places",
        className: "ow--img-c",
        src: themeConfig.assets.galleryPlacesUrl,
        alt: "存储在地点图库中的高地溪流风景",
        caption: "地点",
        count: "9",
        at: 0.48,
        drift: 16,
      },
    ] satisfies readonly GalleryCardItem[],
    addImageLabel: "添加图片",
    toolbarChips: [
      { label: "总结", kbd: "⌘S" },
      { label: "改写", kbd: "⌘R" },
      { label: "稍后处理", kbd: "L" },
    ] satisfies readonly ShortcutChip[],
    focusChart: {
      title: "本周专注度",
      delta: "+12%",
      bars: [46, 62, 34, 28, 74, 58, 66] as readonly number[],
      nowIndex: 6,
      axisStart: "周四",
      axisEnd: "现在",
    },
    composer: {
      placeholder: "问 Kin 任何事…",
      typedPrompt: "把我和 Ana 的下午 3 点安排改到周五，并告诉她改期原因。",
      chips: ["图片", "文档"] as readonly string[],
      openLabel: "打开 Kin 对话",
    },
    toastText: "完成。Ana 的时间已更新。",
  },
  memory: {
    badge: "设备端",
    eyebrow: "记忆",
    titlePrimary: "Kin 替你记住，所以你不必费心。",
    titleSecondary: "它保留的一切，都只留在你的设备上。",
    body: "那些你希望朋友替你记住的人、地点和承诺，都存放在只有你能触及的地方。",
    chips: [
      { label: "人物" },
      { label: "地点" },
      { label: "承诺" },
      { label: "偏好" },
    ] satisfies readonly ShortcutChip[],
    rememberedPanel: {
      title: "已记住",
      rangeAriaLabel: "时间范围",
      defaultRange: "Week" as MemoryRangeKey,
      ranges: ["Day", "Week", "Month"] as readonly MemoryRangeKey[],
      rangeLabels: { Day: "日", Week: "周", Month: "月" } satisfies Record<MemoryRangeKey, string>,
      nowLabel: "现在",
      keptSuffix: "个时刻已保留",
      forgottenSuffix: "个时刻按要求忘记",
      datasets: {
        Day: {
          values: [14, 22, 46, 38, 18, 26, 58, 44, 30, 62, 40, 72],
          axis: ["上午 8 点", "上午 10 点", "中午 12 点", "下午 2 点", "下午 4 点", "现在"],
          now: 11,
          keptCount: 48,
          forgottenCount: 9,
        },
        Week: {
          values: [48, 62, 30, 24, 70, 56, 66],
          axis: ["周四", "周五", "周六", "周日", "周一", "周二", "现在"],
          now: 6,
          keptCount: 1204,
          forgottenCount: 312,
        },
        Month: {
          values: [
            34, 52, 28, 61, 44, 22, 57, 70, 38, 26, 49, 63, 31, 55, 72,
            40, 24, 58, 66, 35, 47, 69, 29, 53, 74, 42, 36, 60, 51, 68,
          ],
          axis: ["9 月 22 日", "9 月 29 日", "10 月 6 日", "10 月 13 日", "现在"],
          now: 29,
          keptCount: 4892,
          forgottenCount: 1140,
        },
      } satisfies Record<MemoryRangeKey, BarDataset>,
    },
    storagePanel: {
      title: "存储位置",
      badge: "已加密",
      devicePercent: 100,
      deviceLabel: "此设备 · 100%",
      cloudLabel: "云端 · 0%",
      chips: [
        { label: "随时忘记", kbd: "⌘⌫" },
        { label: "导出", kbd: "⌘E" },
      ] satisfies readonly ShortcutChip[],
    },
  },
  agents: {
    badge: "实时",
    eyebrow: "代理",
    titlePrimary: "它替你行动。",
    titleSecondary: "但会在行动前先询问。",
    body: "从收件箱、日历到日常事务，代理替你处理繁琐工作；遇到需要你决定的事，它会停下来。",
    chips: [
      { label: "询问 Kin", kbd: "⌘K" },
      { label: "总结", kbd: "⌘S" },
      { label: "稍后处理", kbd: "L" },
    ] satisfies readonly ShortcutChip[],
    timeSavedPanel: {
      title: "今日节省时间",
      minutesCount: 134,
      initialFormatted: "2 小时 14 分",
      values: [
        10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 84, 10, 10, 10, 10, 24,
        24, 24, 66, 40, 10, 10, 10, 52, 10, 92, 30, 10, 10, 48, 64,
      ] as readonly number[],
      axis: ["上午 6 点", "上午 8 点", "上午 10 点", "中午 12 点", "下午 2 点", "现在"] as readonly string[],
      now: 30,
      handledCount: 3240,
      nowLabel: "现在",
      noteSuffix: "本周已处理 · 还有 3 项等待你的决定",
    },
    goldenTimePanel: {
      title: "黄金时间",
      badge: "需要你处理 · 3",
      percentCount: 78,
      statLabel: "在你专注时处理",
      totalTicks: 48,
      litTicks: 37,
      note: "22% 需要你确认 · 它们会在 9:30 等你",
    },
  },
  modals: {
    demoNoticeBadge: "交互式演示",
    closeLabel: "关闭对话框",
    chat: {
      title: "和 Kin 对话",
      subtitle: "把问题交给 Kin，先从一个小任务开始。",
      disclaimer: "消息会发送至已配置的通义千问 API。请不要输入密码或其他敏感信息。",
      welcome: "你好，我是 Kin。你想先处理什么？",
      inputLabel: "输入消息",
      inputPlaceholder: "例如：帮我整理今天的待办…",
      sendLabel: "发送",
      loadingLabel: "Kin 正在思考…",
      errorLabel: "暂时无法连接 Kin，请稍后再试。",
    },
    access: {
      title: "申请私测版访问权限",
      subtitle: "Kin OS 0.9 将以安静且经过硬件验证的批次逐步开放。",
      demoDisclaimer:
        "仅为交互式演示——不会传输、存储或订阅任何信息。",
      emailLabel: "工作或个人邮箱",
      emailPlaceholder: "you@domain.example",
      focusLabel: "你希望 Kin 首先守护什么？",
      focusOptions: [
        "日程与承诺",
        "收件箱整理",
        "私密设备端记忆",
      ] as readonly string[],
      submitLabel: "预览候补资格",
      confirmedTitle: "演示资格已预留",
      confirmedBody:
        "模拟排位：Kin OS 0.9 私测队列第 4,182 位。没有发送或存储任何邮件。",
      resetLabel: "重新填写",
    },
    signin: {
      title: "登录 Kin OS",
      subtitle: "使用通行密钥或设备密钥解锁你的本地安全区。",
      demoDisclaimer:
        "仅为交互式演示——不会进行真实身份验证或账户查询。",
      handleLabel: "设备标识或邮箱",
      handlePlaceholder: "kin.local · alex",
      passkeyLabel: "模拟通行密钥解锁",
      unlockedTitle: "本地安全区已解锁（演示）",
      unlockedBody:
        "模拟本地会话仅对当前预览标签页有效，不会签发任何云端令牌。",
      enclaveMeta: "密钥指纹 · 9F4A·C8E2 · 仅设备端",
      lockLabel: "锁定演示会话",
    },
    status: {
      title: "系统状态",
      subtitle: "Kin OS 0.9 本地运行时与渲染器遥测。",
      demoDisclaimer:
        "交互式演示——模拟本地操作系统遥测，以及浏览器渲染器的实时状态。",
      renderer: {
        name: "点云舞台",
        fallbackDetail: "CSS 点阵降级模式已启用（WebGL 不可用）",
        activePrefix: "运行中 · ",
        activeSuffix: " 个 .pcd 点 + GPGPU 液体唤醒",
        initializing: "正在初始化 Three.js WebGL 点云人像…",
        fallbackLabel: "降级模式",
        webglLabel: "WebGL",
      },
      jumpHeading: "跳转到区块",
      jumpLinks: [
        { label: "顶部 · 首屏", href: "#top" },
        { label: "OS 界面", href: "#os" },
        { label: "设备端记忆", href: "#memory" },
        { label: "实时代理", href: "#agents" },
      ] as readonly { label: string; href: string }[],
      subsystems: [
        {
          name: "设备端记忆安全区",
          state: "运行正常",
          detail: "本地加密索引 · 云端同步 0%",
          tone: "lavender",
        },
        {
          name: "实时代理防护",
          state: "正在聆听",
          detail: "行动前询问策略 · 3 项待审核",
          tone: "live",
        },
        {
          name: "语音与上下文总线",
          state: "待机",
          detail: "本地推理就绪 · 唤醒延迟 14 毫秒",
          tone: "quiet",
        },
      ] satisfies readonly StatusSubsystem[],
    },
  },
} as const;
