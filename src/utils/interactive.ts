import type { GpuListingRow } from "../data/homeData";

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Validates newsletter email input with a pragmatic RFC-lite check.
 */
export function validateNewsletterEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Filters GPU marketplace showcase rows by Supply vs Demand tab.
 */
export function filterGpuListings(
  rows: GpuListingRow[],
  mode: "supply" | "demand"
): GpuListingRow[] {
  return rows.filter((row) => row.mode === mode);
}

/**
 * Computes the next expanded accordion index while ensuring clean toggle behavior.
 */
export function getNextAccordionIndex(
  currentIndex: number,
  clickedIndex: number,
  allowCollapse = true
): number {
  if (clickedIndex < 0) return -1;
  if (currentIndex === clickedIndex) {
    return allowCollapse ? -1 : currentIndex;
  }
  return clickedIndex;
}

/**
 * Safely wraps carousel or horizontal testimonial accordion navigation indices.
 */
export function cycleTestimonialIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

/**
 * Derives navbar logo-morph compact state and directional downward hide/glide state.
 */
export function computeNavScrollState(
  scrollY: number,
  previousScrollY: number,
  previousHidden: boolean,
  threshold = 90
): { isCompact: boolean; isHidden: boolean } {
  const y = Math.max(0, scrollY);
  const isCompact = y > threshold;
  if (!isCompact) {
    return { isCompact: false, isHidden: false };
  }
  const delta = y - previousScrollY;
  if (delta > 3) {
    return { isCompact: true, isHidden: true };
  }
  if (delta < -3) {
    return { isCompact: true, isHidden: false };
  }
  return { isCompact: true, isHidden: previousHidden };
}

/**
 * Derives scroll-linked visual states matching the live curve-synchronized wireframe reveal:
 * - At scrollY = 0, curve top sits below 100vh -> progress = 0 -> maskPositionPx = vh (hidden)
 * - As curve scrolls up across the viewport (from curveTop - vh to curveTop), mask rises 1:1 with the curve boundary
 * - When progress > 0.85, the blueprint GPU logo fades into view
 */
export function computeScrollStageProgress(
  scrollY: number,
  viewportHeight: number,
  curveDocTop?: number
): {
  wireframeBlend: number;
  curveProgress: number;
  maskPositionPx: number;
  showLogo: boolean;
  compactNav: boolean;
} {
  const safeHeight = Math.max(viewportHeight, 480);
  const effectiveCurveTop = curveDocTop ?? safeHeight + Math.round(safeHeight * 0.078);
  const start = effectiveCurveTop - safeHeight;
  const rawProgress = (scrollY - start) / safeHeight;
  const curveProgress = clamp01(rawProgress);
  const maskPositionPx = safeHeight * (1 - curveProgress);

  return {
    wireframeBlend: curveProgress,
    curveProgress,
    maskPositionPx,
    showLogo: curveProgress > 0.85,
    compactNav: scrollY > 90,
  };
}

/**
 * Calculates scale and fade opacity for a card inside a sticky vertical deck.
 */
export function computeStickyDeckCardTransform(
  deckTopY: number,
  viewportHeight: number,
  cardIndex: number,
  totalCards: number
): { scale: number; opacity: number } {
  if (cardIndex >= totalCards - 1) {
    return { scale: 1, opacity: 1 };
  }
  const safeH = Math.max(viewportHeight, 400);
  const cardStart = cardIndex * safeH;
  const scrolledIntoDeck = -deckTopY;
  const raw = (scrolledIntoDeck - cardStart) / safeH;
  const progress = clamp01(raw);
  return {
    scale: 1 - 0.06 * progress,
    opacity: Math.max(0, 1 - progress / 0.65),
  };
}

/**
 * Normalized 0..1 progress as an element travels through the viewport.
 */
export function computeElementScrollProgress(
  scrollY: number,
  viewportHeight: number,
  elementDocTop: number,
  elementHeight: number,
  startViewportRatio = 0.88,
  endViewportRatio = 0.2
): number {
  const vh = Math.max(viewportHeight, 360);
  const startScroll = elementDocTop - vh * startViewportRatio;
  const endScroll = elementDocTop + Math.max(elementHeight, 100) - vh * endViewportRatio;
  const span = Math.max(1, endScroll - startScroll);
  return clamp01((scrollY - startScroll) / span);
}

/**
 * Computes progressive blue-trace and GPU activation states across the Why Hyperbolic circuit diagram.
 */
export function computeWhyCircuitState(
  topProgress: number,
  boxProgress: number,
  matrixProgress: number
): {
  curve: number;
  hOne: number;
  hTwo: number;
  gridBus: number;
  dropLines: number;
  handle: number;
  stemOut: number;
  clustersActive: boolean;
  frameBorder: number;
  innerDividers: number;
  matrixPathIn: number;
  matrixBus: number;
  activeMatrixRows: number;
} {
  const tp = clamp01(topProgress);
  const bp = clamp01(boxProgress);
  const mp = clamp01(matrixProgress);

  const curve = clamp01(tp / 0.58);
  const hOne = clamp01((tp - 0.14) / 0.42);
  const hTwo = clamp01((tp - 0.1) / 0.44);
  const gridBus = clamp01((tp - 0.25) / 0.4);
  const dropLines = clamp01((tp - 0.52) / 0.35);
  const handle = clamp01((tp - 0.68) / 0.24);
  const stemOut = clamp01((tp - 0.84) / 0.16);
  const clustersActive = tp >= 0.34;

  const frameBorder = clamp01(bp / 0.62);
  const innerDividers = clamp01((bp - 0.18) / 0.55);

  const matrixPathIn = clamp01(mp / 0.24);
  const matrixBus = clamp01((mp - 0.14) / 0.58);
  const activeMatrixRows = Math.min(
    7,
    Math.max(0, Math.floor(clamp01((mp - 0.08) / 0.66) * 7 + 0.001))
  );

  return {
    curve,
    hOne,
    hTwo,
    gridBus,
    dropLines,
    handle,
    stemOut,
    clustersActive,
    frameBorder,
    innerDividers,
    matrixPathIn,
    matrixBus,
    activeMatrixRows,
  };
}

/**
 * Computes Footer SVG asymptote line trace & staggered node dot reveals.
 */
export function computeFooterTraceState(progress: number): {
  lineProgress: number;
  dotRightActive: boolean;
  dotMidActive: boolean;
  dotLeftActive: boolean;
} {
  const p = clamp01(progress);
  return {
    lineProgress: clamp01(p / 0.85),
    dotRightActive: p >= 0.48,
    dotMidActive: p >= 0.62,
    dotLeftActive: p >= 0.76,
  };
}
