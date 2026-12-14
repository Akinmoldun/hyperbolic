import Lenis from "lenis";

export type ScrollFrameCallback = (scrollY: number, viewportHeight: number) => void;

const listeners = new Set<ScrollFrameCallback>();
let lenisInstance: Lenis | null = null;
let rafId = 0;
let pendingDispatch = false;
let currentScrollY = 0;

function dispatchNow() {
  pendingDispatch = false;
  if (typeof window === "undefined") return;
  const vh = window.innerHeight || 900;
  currentScrollY = lenisInstance ? lenisInstance.scroll : window.scrollY;
  listeners.forEach((cb) => cb(currentScrollY, vh));
}

function scheduleDispatch() {
  if (pendingDispatch || typeof window === "undefined") return;
  pendingDispatch = true;
  window.requestAnimationFrame(dispatchNow);
}

/**
 * Initializes the single page-wide Lenis smooth-scroll engine + shared RAF loop.
 * Call once at the root App component.
 */
export function mountSmoothScrollEngine(): () => void {
  if (typeof window === "undefined") return () => {};

  if (!lenisInstance) {
    lenisInstance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      respectReducedMotion: true,
    });
    currentScrollY = window.scrollY;

    lenisInstance.on("scroll", () => {
      dispatchNow();
    });
  }

  const loop = (time: number) => {
    lenisInstance?.raf(time);
    rafId = window.requestAnimationFrame(loop);
  };
  rafId = window.requestAnimationFrame(loop);

  const onNativeScroll = () => {
    // Sync when Playwright or programmatic scrollTo moves window.scrollY outside Lenis wheel events
    if (lenisInstance && Math.abs(window.scrollY - lenisInstance.scroll) > 1.5) {
      lenisInstance.reset();
    }
    scheduleDispatch();
  };

  const onResize = () => {
    lenisInstance?.resize();
    scheduleDispatch();
  };

  window.addEventListener("scroll", onNativeScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  return () => {
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener("scroll", onNativeScroll);
    window.removeEventListener("resize", onResize);
    lenisInstance?.destroy();
    lenisInstance = null;
  };
}

/**
 * Registers a zero-allocation draw callback executed inside the unified scroll loop.
 */
export function subscribeScrollFrame(cb: ScrollFrameCallback): () => void {
  listeners.add(cb);
  if (typeof window !== "undefined") {
    const vh = window.innerHeight || 900;
    const y = lenisInstance ? lenisInstance.scroll : window.scrollY;
    cb(y, vh);
  }
  return () => {
    listeners.delete(cb);
  };
}

/**
 * Re-triggers all registered scroll callbacks cleanly after layout measurement updates.
 */
export function requestScrollSync(): void {
  scheduleDispatch();
}

/**
 * Smoothly scrolls to a target element ID or numeric offset via Lenis (with safe fallback).
 */
export function smoothScrollTo(
  target: number | HTMLElement,
  immediate = false
): void {
  if (typeof window === "undefined") return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      immediate,
      duration: immediate ? 0 : 1.15,
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  } else {
    target.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

/**
 * Reads document-relative top & height outside scroll ticks, auto-updating via ResizeObserver.
 */
export function observeDocumentMetrics(
  el: HTMLElement | null,
  onMetrics: (top: number, height: number) => void
): () => void {
  if (!el || typeof window === "undefined") return () => {};

  const measure = () => {
    const rect = el.getBoundingClientRect();
    onMetrics(rect.top + window.scrollY, rect.height);
    scheduleDispatch();
  };

  measure();

  const ro =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => measure())
      : null;
  ro?.observe(el);
  ro?.observe(document.body);
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("load", measure, { passive: true });

  return () => {
    ro?.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("load", measure);
  };
}
