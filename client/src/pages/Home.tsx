import { useCallback, useEffect, useRef, useState } from "react";
import { AgentsSection } from "@/components/kin/AgentsSection";
import { HeroSection } from "@/components/kin/HeroSection";
import { KinDemoModals } from "@/components/kin/KinDemoModals";
import { KinHeader } from "@/components/kin/KinHeader";
import { KinStage } from "@/components/kin/KinStage";
import { MemorySection } from "@/components/kin/MemorySection";
import { OsSection } from "@/components/kin/OsSection";
import { siteConfig, type ModalId } from "@/config/siteConfig";
import { themeConfig } from "@/config/themeConfig";
import { initCloud, type CloudController } from "@/lib/kin/cloud";
import { initCursor, type CursorController } from "@/lib/kin/cursor";
import { initFrame } from "@/lib/kin/frame";
import { initHeaderClock, type HeaderClockController } from "@/lib/kin/headerClock";
import { initReveal, type RevealController } from "@/lib/kin/reveal";
import { initScroll } from "@/lib/kin/scroll";
import { initSquircles } from "@/lib/kin/squircle";
import { addVeil } from "@/lib/kin/veil";

declare global {
  interface Window {
    __site?: {
      cloud: CloudController;
      header: HeaderClockController | null;
    };
  }
}

const MODAL_HASHES: Record<string, ModalId> = {
  "#access": "access",
  "#signin": "signin",
  "#status": "status",
  "#chat": "chat",
};

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);
  const [pointCount, setPointCount] = useState(0);
  const revealRef = useRef<RevealController | null>(null);

  const scrollToHash = useCallback((hash: string) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = still ? "auto" : "smooth";

    if (hash === "#top" || hash === "") {
      window.scrollTo({ top: 0, behavior });
      if (window.location.hash !== "#top") {
        window.history.replaceState(null, "", "#top");
      }
      return;
    }

    const id = hash.replace(/^#/, "");
    const target = document.getElementById(id);
    if (!target) return;

    let topY: number;
    if (id === "os") {
      // Scroll directly into the settled framed OS showcase pose
      const rect = target.getBoundingClientRect();
      topY = rect.top + window.scrollY + window.innerHeight * 1.75;
    } else {
      const col = target.querySelector<HTMLElement>(".screen__col");
      const anchorEl = col ?? target;
      topY = Math.max(
        0,
        anchorEl.getBoundingClientRect().top + window.scrollY - 88
      );
    }

    window.scrollTo({ top: topY, behavior });
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
    window.setTimeout(() => {
      revealRef.current?.revealVisible();
    }, still ? 30 : 450);
  }, []);

  const openModal = useCallback((modal: ModalId) => {
    setActiveModal(modal);
    const hash = `#${modal}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    if (window.location.hash in MODAL_HASHES) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = siteConfig.locale.lang;
    document.documentElement.dir = siteConfig.locale.dir;
    document.title = siteConfig.meta.title;

    const headerEl = document.querySelector<HTMLElement>("[data-header]");
    const stageEl = document.querySelector<HTMLElement>("[data-stage]");
    const frameHeadEl = document.querySelector<HTMLElement>("[data-frame-head]");
    const osEl = document.querySelector<HTMLElement>('[data-screen="os"]');
    const memoryEl = document.querySelector<HTMLElement>('[data-screen="memory"]');
    const agentsEl = document.querySelector<HTMLElement>('[data-screen="agents"]');
    const titleEl = document.querySelector<HTMLElement>(".hero__title");

    if (!stageEl || !osEl || !memoryEl || !agentsEl) return;

    // Support ?at=0..1 scroll inspection parameter synchronously before choreography init
    const at = new URLSearchParams(window.location.search).get("at");
    if (at !== null) {
      window.history.scrollRestoration = "manual";
      const ratio = Number(at);
      if (!Number.isNaN(ratio)) {
        window.scrollTo(
          0,
          ratio *
            Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        );
      }
    }

    const headerClock = initHeaderClock(headerEl);
    const sq = initSquircles(document);
    const reveal = initReveal(document);
    revealRef.current = reveal;

    const cloud = initCloud(stageEl, themeConfig.cloud, () => {
      setWebglFallback(true);
    });
    const veil = addVeil(document.body);
    const scroll = initScroll({
      os: osEl,
      memory: memoryEl,
      agents: agentsEl,
    });
    const frame = initFrame({
      section: osEl,
      stage: stageEl,
      head: frameHeadEl,
      header: headerEl,
      cloud,
    });

    let cursor: CursorController | null = null;
    let mounted = true;

    cloud.ready.then((readyCloud) => {
      if (!mounted) return;
      if (readyCloud.fallback) {
        setWebglFallback(true);
        return;
      }
      setPointCount(readyCloud.pointCount);
      cursor = initCursor(readyCloud, scroll);
      if (cursor) {
        readyCloud.state = cursor.state;
        Object.defineProperty(readyCloud, "liquid", {
          configurable: true,
          get: () => cursor?.liquid,
        });
      }
    });

    let titleRo: ResizeObserver | null = null;
    if (titleEl) {
      let tTop = 0;
      let tLeft = 0;
      let lastMask = "";
      const measureTitle = () => {
        tTop = titleEl.offsetTop - titleEl.offsetHeight / 2;
        tLeft = titleEl.offsetLeft;
        lastMask = "";
      };
      titleRo = new ResizeObserver(measureTitle);
      titleRo.observe(document.body);
      measureTitle();

      cloud.onPlace = () => {
        if (document.documentElement.classList.contains("is-hero-out")) return;
        const n = cloud.headNdc;
        const { w, h } = cloud.headPx;
        const x = ((n.x + 1) / 2) * window.innerWidth - tLeft;
        const y = ((1 - n.y) / 2) * window.innerHeight - tTop;
        const v = [
          x,
          y,
          (w * 0.5) / 0.64,
          (h * 0.5 * 1.08) / 0.64,
        ]
          .map(Math.round)
          .join("|");
        if (v === lastMask) return;
        lastMask = v;
        const [hx, hy, rx, ry] = v.split("|");
        titleEl.style.setProperty("--hx", `${hx}px`);
        titleEl.style.setProperty("--hy", `${hy}px`);
        titleEl.style.setProperty("--hrx", `${rx}px`);
        titleEl.style.setProperty("--hry", `${ry}px`);
      };
    }

    window.__site = { cloud, header: headerClock };

    if (at !== null) {
      reveal.revealVisible();
    }

    // Handle initial hash & hashchange navigation
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash in MODAL_HASHES) {
        setActiveModal(MODAL_HASHES[hash]);
      } else if (hash === "#memory" || hash === "#agents" || hash === "#os") {
        scrollToHash(hash);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);

    return () => {
      mounted = false;
      window.removeEventListener("hashchange", handleHash);
      titleRo?.disconnect();
      cursor?.destroy();
      frame?.destroy();
      scroll.destroy();
      veil.destroy();
      reveal.destroy();
      revealRef.current = null;
      sq.destroy();
      headerClock?.destroy();
      cloud.dispose();
      delete window.__site;
    };
  }, [scrollToHash]);

  return (
    <>
      <KinHeader
        onNavigateSection={scrollToHash}
        onOpenModal={openModal}
      />

      <main id="top">
        <HeroSection onOpenChat={() => openModal("chat")} />
        <OsSection onOpenChat={() => openModal("chat")} />
        <MemorySection />
        <AgentsSection />
      </main>

      <KinStage />

      <KinDemoModals
        activeModal={activeModal}
        onClose={closeModal}
        onNavigateSection={scrollToHash}
        webglFallback={webglFallback}
        pointCount={pointCount}
      />
    </>
  );
}
