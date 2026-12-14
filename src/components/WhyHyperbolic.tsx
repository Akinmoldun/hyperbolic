import React, { useEffect, useRef } from "react";
import { WHY_HYPERBOLIC_CONTENT } from "../data/homeData";
import {
  computeElementScrollProgress,
  computeWhyCircuitState,
} from "../utils/interactive";
import {
  observeDocumentMetrics,
  subscribeScrollFrame,
} from "../utils/scrollEngine";
import { RevealEyebrow } from "./BrandMark";

type TileKind = "fan" | "back";

// Exact 2x3 top clusters matching hyperbolic.studiofreight.dev
const LEFT_CLUSTER_TILES: TileKind[] = ["fan", "back", "back", "fan", "fan", "back"];
const RIGHT_CLUSTER_TILES: TileKind[] = ["back", "fan", "fan", "back", "back", "fan"];

// Exact 7x7 bottom GPU matrix pattern verified from live site:
// Columns 2 & 4 plus center tile (row 3, col 3) are 3090 fans; all others are H100 chassis.
const MATRIX_ROWS = 7;
const MATRIX_COLS = 7;
const MATRIX_TILES: { row: number; col: number; kind: TileKind }[] = Array.from(
  { length: MATRIX_ROWS * MATRIX_COLS },
  (_, index) => {
    const row = Math.floor(index / MATRIX_COLS);
    const col = index % MATRIX_COLS;
    const isFan = col === 2 || col === 4 || (row === 3 && col === 3);
    return { row, col, kind: isFan ? "fan" : "back" };
  }
);

const GpuWireframeTile: React.FC<{
  kind: TileKind;
  tileRef?: (el: HTMLDivElement | null) => void;
}> = ({ kind, tileRef }) => (
  <div ref={tileRef} className="hb-gpu-tile select-none">
    <div className="hb-gpu-tile-inner">
      {kind === "fan" ? (
        <>
          <img
            src="/images/why/3090.png"
            alt=""
            decoding="async"
            className="h-full w-full object-cover"
          />
          <img
            src="/images/why/3090-fan.png"
            alt=""
            decoding="async"
            className="gpu-fan-spinning pointer-events-none absolute right-[4.5%] -top-[1%] h-full w-[35%] object-contain"
          />
        </>
      ) : (
        <>
          <img
            src="/images/why/h100.png"
            alt=""
            decoding="async"
            className="h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="gpu-led-blinking absolute left-[3%] top-[6%] h-[1.02564vw] w-[1.02564vw] md:h-[0.27778vw] md:w-[0.27778vw] rounded-full bg-[#594CE9]"
          />
        </>
      )}
    </div>
  </div>
);

const InternalClusterPaths: React.FC<{
  cols: number;
  rows: number;
  vStrokeRefs: React.MutableRefObject<(SVGPathElement | null)[]>;
  hStrokeRefs: React.MutableRefObject<(SVGPathElement | null)[]>;
}> = ({ cols, rows, vStrokeRefs, hStrokeRefs }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-[8.97436vw_var(--layout-column-width)] md:inset-[2.95139vw_var(--layout-column-width)] text-[#EBEBEB]"
  >
    <div className="absolute inset-0 flex justify-between">
      {Array.from({ length: cols }).map((_, idx) => (
        <svg
          key={`v-${idx}`}
          width="2"
          height="100"
          viewBox="0 0 2 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-full w-[2px]"
        >
          <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
          <path
            ref={(el) => {
              vStrokeRefs.current[idx] = el;
            }}
            d="M1 0V100"
            stroke="#594CE9"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
        </svg>
      ))}
    </div>
    <div className="absolute inset-0 flex flex-col justify-between">
      {Array.from({ length: rows }).map((_, idx) => (
        <svg
          key={`h-${idx}`}
          width="100"
          height="2"
          viewBox="0 0 100 2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[2px]"
        >
          <path d="M0 1H100" stroke="#EBEBEB" strokeWidth="2" />
          <path
            ref={(el) => {
              hStrokeRefs.current[idx] = el;
            }}
            d="M0 1H100"
            stroke="#594CE9"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
        </svg>
      ))}
    </div>
  </div>
);

export const WhyHyperbolic: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridOneRef = useRef<HTMLDivElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);
  const gridTwoRef = useRef<HTMLDivElement>(null);

  const metricsRef = useRef({
    topStart: 4800,
    topH: 820,
    boxStart: 5600,
    boxH: 700,
    matrixStart: 6400,
    matrixH: 720,
  });

  // Top stage SVG path refs
  const curveStrokeRef = useRef<SVGPathElement>(null);
  const hOneStrokeRef = useRef<SVGPathElement>(null);
  const hTwoStrokeRef = useRef<SVGPathElement>(null);
  const vOneStrokeRef = useRef<SVGPathElement>(null);
  const vTwoStrokeRef = useRef<SVGPathElement>(null);
  const handleLeftRef = useRef<SVGPathElement>(null);
  const handleRightRef = useRef<SVGPathElement>(null);
  const vThreeStrokeRef = useRef<SVGPathElement>(null);

  // Mobile circuit path refs
  const mobileInStrokeRef = useRef<SVGPathElement>(null);
  const mobileDrop1Ref = useRef<SVGPathElement>(null);
  const mobileDrop2Ref = useRef<SVGPathElement>(null);
  const mobileBusVRefs = useRef<(SVGPathElement | null)[]>([]);
  const mobileBusHRefs = useRef<(SVGPathElement | null)[]>([]);

  // Cluster internal bus path refs
  const leftBusVRefs = useRef<(SVGPathElement | null)[]>([]);
  const leftBusHRefs = useRef<(SVGPathElement | null)[]>([]);
  const rightBusVRefs = useRef<(SVGPathElement | null)[]>([]);
  const rightBusHRefs = useRef<(SVGPathElement | null)[]>([]);

  // Cluster tile refs
  const leftTileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightTileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileTileRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 5-pillar frame & divider SVG refs
  const frameLeftHalfRef = useRef<SVGPathElement>(null);
  const frameRightHalfRef = useRef<SVGPathElement>(null);
  const boxVOneRef = useRef<SVGPathElement>(null);
  const boxVTwoRef = useRef<SVGPathElement>(null);
  const boxHOneRef = useRef<SVGPathElement>(null);

  // Bottom 7x7 matrix SVG & tile refs
  const matrixPathInRef = useRef<SVGPathElement>(null);
  const matrixBusVRefs = useRef<(SVGPathElement | null)[]>([]);
  const matrixBusHRefs = useRef<(SVGPathElement | null)[]>([]);
  const matrixTileRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile bottom cluster refs
  const mobileOutStemRef = useRef<SVGPathElement>(null);
  const mobileOutHandleLeftRef = useRef<SVGPathElement>(null);
  const mobileOutHandleRightRef = useRef<SVGPathElement>(null);
  const mobileOutTileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        el.classList.toggle(
          "animations-paused",
          !(entries[0]?.isIntersecting ?? true)
        );
      },
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const u1 = observeDocumentMetrics(gridOneRef.current, (top, height) => {
      metricsRef.current.topStart = top;
      metricsRef.current.topH = height;
    });
    const u2 = observeDocumentMetrics(frameBoxRef.current, (top, height) => {
      metricsRef.current.boxStart = top;
      metricsRef.current.boxH = height;
    });
    const u3 = observeDocumentMetrics(gridTwoRef.current, (top, height) => {
      metricsRef.current.matrixStart = top;
      metricsRef.current.matrixH = height;
    });

    const setDash = (el: SVGPathElement | null, progress: number) => {
      if (el) el.style.strokeDashoffset = String(1 - progress);
    };

    const unscroll = subscribeScrollFrame((scrollY, vh) => {
      const m = metricsRef.current;
      const topProgress = computeElementScrollProgress(
        scrollY,
        vh,
        m.topStart,
        m.topH,
        0.9,
        0.15
      );
      const boxProgress = computeElementScrollProgress(
        scrollY,
        vh,
        m.boxStart,
        m.boxH,
        0.88,
        0.22
      );
      const matrixProgress = computeElementScrollProgress(
        scrollY,
        vh,
        m.matrixStart,
        m.matrixH,
        0.92,
        0.18
      );

      const s = computeWhyCircuitState(topProgress, boxProgress, matrixProgress);

      // Top desktop conduit & cluster circuits
      setDash(curveStrokeRef.current, s.curve);
      setDash(hOneStrokeRef.current, s.hOne);
      setDash(hTwoStrokeRef.current, s.hTwo);
      setDash(vOneStrokeRef.current, s.dropLines);
      setDash(vTwoStrokeRef.current, s.dropLines);
      setDash(handleLeftRef.current, s.handle);
      setDash(handleRightRef.current, s.handle);
      setDash(vThreeStrokeRef.current, s.stemOut);

      leftBusVRefs.current.forEach((el) => setDash(el, s.gridBus));
      leftBusHRefs.current.forEach((el, r) =>
        setDash(el, Math.max(0, Math.min(1, s.gridBus * 1.4 - r * 0.2)))
      );
      rightBusVRefs.current.forEach((el) => setDash(el, s.gridBus));
      rightBusHRefs.current.forEach((el, r) =>
        setDash(el, Math.max(0, Math.min(1, s.gridBus * 1.4 - r * 0.2)))
      );

      // Row-by-row activation wave on top clusters
      LEFT_CLUSTER_TILES.forEach((_, idx) => {
        const row = Math.floor(idx / 2);
        const rowReady = s.clustersActive && s.gridBus >= row * 0.25 + 0.15;
        leftTileRefs.current[idx]?.classList.toggle("is-active", rowReady);
        mobileTileRefs.current[idx]?.classList.toggle("is-active", rowReady);
      });
      RIGHT_CLUSTER_TILES.forEach((_, idx) => {
        const row = Math.floor(idx / 2);
        const rowReady = s.clustersActive && s.gridBus >= row * 0.25 + 0.1;
        rightTileRefs.current[idx]?.classList.toggle("is-active", rowReady);
      });

      // Mobile top & bottom strokes
      setDash(mobileInStrokeRef.current, s.curve);
      setDash(mobileDrop1Ref.current, s.dropLines);
      setDash(mobileDrop2Ref.current, s.dropLines);
      mobileBusVRefs.current.forEach((el) => setDash(el, s.gridBus));
      mobileBusHRefs.current.forEach((el) => setDash(el, s.gridBus));

      // 5-Card Box symmetric frame & internal hairline traces
      setDash(frameLeftHalfRef.current, s.frameBorder);
      setDash(frameRightHalfRef.current, s.frameBorder);
      setDash(boxVOneRef.current, s.innerDividers);
      setDash(boxVTwoRef.current, s.innerDividers);
      setDash(boxHOneRef.current, s.innerDividers);

      // Bottom 7x7 active matrix (all 49 tiles cascade active cleanly row-by-row)
      setDash(matrixPathInRef.current, s.matrixPathIn);
      matrixBusVRefs.current.forEach((el) => setDash(el, s.matrixBus));
      matrixBusHRefs.current.forEach((el, row) => {
        const rowLineProg =
          row < s.activeMatrixRows
            ? 1
            : Math.max(0, Math.min(1, (s.matrixBus - row * 0.1) / 0.22));
        setDash(el, rowLineProg);
      });
      MATRIX_TILES.forEach((tile, idx) => {
        matrixTileRefs.current[idx]?.classList.toggle(
          "is-active",
          tile.row < s.activeMatrixRows
        );
      });

      // Mobile bottom mini cluster
      setDash(mobileOutStemRef.current, s.matrixPathIn);
      setDash(mobileOutHandleLeftRef.current, s.matrixBus);
      setDash(mobileOutHandleRightRef.current, s.matrixBus);
      LEFT_CLUSTER_TILES.forEach((_, idx) => {
        const row = Math.floor(idx / 2);
        mobileOutTileRefs.current[idx]?.classList.toggle(
          "is-active",
          s.activeMatrixRows > row * 2
        );
      });
    });

    return () => {
      u1();
      u2();
      u3();
      unscroll();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why"
      className="animations-paused bg-white my-[23.59vw] md:my-[16.6667vw] overflow-x-clip scroll-mt-16"
    >
      {/* Headline matching .why_headline (cols 7..12 desktop) */}
      <div className="layout-grid mb-6 md:mb-0">
        <div className="col-span-4 md:col-start-7 md:col-span-6">
          <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
            {WHY_HYPERBOLIC_CONTENT.eyebrow}
          </RevealEyebrow>
          <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
            {WHY_HYPERBOLIC_CONTENT.heading}
          </h2>
        </div>
      </div>

      {/* TOP STAGE: Dual 6-GPU Circuit Clusters feeding down into the 5-Card Box */}
      <div
        ref={gridOneRef}
        className="relative mx-auto w-full md:h-[56.875vw] md:mt-[3.33333vw]"
      >
        {/* Desktop 7-Path Conduit Overlay */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0"
        >
          {/* Main sweeping curve */}
          <svg
            viewBox="0 0 1440 719"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 z-10 w-full h-[49.9306vw]"
          >
            <path
              d="M1440 1C1440 1 742.5 1 650 1C557.5 1 488 44.5 488 134C488 223.5 488 519 488 584C488 649 402 717.5 283 717.5C164 717.5 0 717.5 0 717.5"
              stroke="#EBEBEB"
              strokeWidth="2"
            />
            <path
              ref={curveStrokeRef}
              d="M1440 1C1440 1 742.5 1 650 1C557.5 1 488 44.5 488 134C488 223.5 488 519 488 584C488 649 402 717.5 283 717.5C164 717.5 0 717.5 0 717.5"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Left Horizontal Branch */}
          <svg
            width="100"
            height="2"
            viewBox="0 0 100 2"
            fill="none"
            preserveAspectRatio="none"
            className="absolute left-0 top-[13.125vw] w-[33.9583vw] h-[2px]"
          >
            <path d="M0 1H100" stroke="#EBEBEB" strokeWidth="2" />
            <path
              ref={hOneStrokeRef}
              d="M100 1H0"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Right Horizontal Bridge across to Left cluster */}
          <svg
            width="100"
            height="2"
            viewBox="0 0 100 2"
            fill="none"
            preserveAspectRatio="none"
            className="absolute right-0 top-[20.8333vw] w-[66.0417vw] h-[2px]"
          >
            <path d="M0 1H100" stroke="#EBEBEB" strokeWidth="2" />
            <path
              ref={hTwoStrokeRef}
              d="M100 1H0"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Left drop stem */}
          <svg
            width="2"
            height="100"
            viewBox="0 0 2 100"
            fill="none"
            preserveAspectRatio="none"
            className="absolute left-[33.8194vw] bottom-[9.93056vw] h-[6.94444vw] w-[2px]"
          >
            <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
            <path
              ref={vOneStrokeRef}
              d="M1 0V100"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Right drop stem */}
          <svg
            width="2"
            height="100"
            viewBox="0 0 2 100"
            fill="none"
            preserveAspectRatio="none"
            className="absolute right-[33.8194vw] bottom-[9.93056vw] h-[26.0417vw] w-[2px]"
          >
            <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
            <path
              ref={vTwoStrokeRef}
              d="M1 0V100"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Rounded Handle combiner */}
          <svg
            viewBox="0 0 1052 43"
            fill="none"
            preserveAspectRatio="none"
            className="absolute bottom-[6.94444vw] left-1/2 w-[32.2917vw] h-[3.125vw] -translate-x-1/2 rotate-180"
          >
            <path
              d="M1 43V13Q1 1 29.41075 1H1022.58925Q1052 1 1052 13V43"
              stroke="#EBEBEB"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={handleLeftRef}
              d="M1 43V13Q1 1 29.41075 1H526"
              stroke="#594CE9"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
            <path
              ref={handleRightRef}
              d="M1052 43V13Q1052 1 1022.58925 1H526"
              stroke="#594CE9"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Center outlet stem into 5-Card Box */}
          <svg
            width="2"
            height="100"
            viewBox="0 0 2 100"
            fill="none"
            preserveAspectRatio="none"
            className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[6.94444vw] w-[2px]"
          >
            <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
            <path
              ref={vThreeStrokeRef}
              d="M1 0V100"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>
        </div>

        {/* Desktop Dual 2x3 GPU Clusters aligned to live columns */}
        <div className="hidden md:grid layout-grid relative z-10 items-start">
          {/* Left 2x3 Cluster (cols 2..5) */}
          <div className="col-start-2 col-span-4 mt-[18.0556vw] relative">
            <div className="grid grid-cols-2 gap-[var(--layout-columns-gap)] relative">
              <InternalClusterPaths
                cols={2}
                rows={3}
                vStrokeRefs={leftBusVRefs}
                hStrokeRefs={leftBusHRefs}
              />
              {LEFT_CLUSTER_TILES.map((kind, i) => (
                <GpuWireframeTile
                  key={`left-${i}`}
                  kind={kind}
                  tileRef={(el) => {
                    leftTileRefs.current[i] = el;
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right 2x3 Cluster (cols 8..11) */}
          <div className="col-start-8 col-span-4 mt-[10.4167vw] relative">
            <div className="grid grid-cols-2 gap-[var(--layout-columns-gap)] relative">
              <InternalClusterPaths
                cols={2}
                rows={3}
                vStrokeRefs={rightBusVRefs}
                hStrokeRefs={rightBusHRefs}
              />
              {RIGHT_CLUSTER_TILES.map((kind, i) => (
                <GpuWireframeTile
                  key={`right-${i}`}
                  kind={kind}
                  tileRef={(el) => {
                    rightTileRefs.current[i] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Top 2x3 Circuit Stage matching live-mobile-why.png */}
        <div className="md:hidden relative px-[var(--layout-margin)] pt-[20vw]">
          <svg
            viewBox="0 0 390 80"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-4 w-full h-[20vw]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 10H195C245 10 272 28 272 78"
              stroke="#EBEBEB"
              strokeWidth="2"
            />
            <path
              ref={mobileInStrokeRef}
              d="M0 10H195C245 10 272 28 272 78"
              stroke="#594CE9"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          <div className="relative grid grid-cols-2 gap-[var(--layout-columns-gap)]">
            <InternalClusterPaths
              cols={2}
              rows={3}
              vStrokeRefs={mobileBusVRefs}
              hStrokeRefs={mobileBusHRefs}
            />
            {LEFT_CLUSTER_TILES.map((kind, i) => (
              <GpuWireframeTile
                key={`mob-${i}`}
                kind={kind}
                tileRef={(el) => {
                  mobileTileRefs.current[i] = el;
                }}
              />
            ))}
          </div>

          <div className="relative h-[13.846vw] w-full">
            <svg
              width="2"
              height="100"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="absolute left-[25.13%] top-0 h-full w-[2px]"
            >
              <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
              <path
                ref={mobileDrop1Ref}
                d="M1 0V100"
                stroke="#594CE9"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>
            <svg
              width="2"
              height="100"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="absolute right-[25.13%] top-0 h-full w-[2px]"
            >
              <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
              <path
                ref={mobileDrop2Ref}
                d="M1 0V100"
                stroke="#594CE9"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* MIDDLE STAGE: Desktop 3x2 Traceable 5-Pillar Grid + Mobile Horizontal Slider */}
      <div ref={frameBoxRef} className="relative">
        {/* Desktop Box */}
        <div className="hidden md:block px-[var(--layout-margin)]">
          <div className="relative rounded-[0.83333vw] bg-white">
            {/* Scroll-drawn Perimeter Frame (#EBEBEB base + symmetric #594CE9 trace from top-center) */}
            <svg
              width="1000"
              height="500"
              viewBox="0 0 1000 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <rect
                x="0.75"
                y="0.75"
                width="998.5"
                height="498.5"
                rx="9"
                ry="16"
                stroke="#EBEBEB"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                ref={frameLeftHalfRef}
                d="M500 0.75H9.75Q0.75 0.75 0.75 16.75V483.25Q0.75 499.25 9.75 499.25H500"
                stroke="#594CE9"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
              <path
                ref={frameRightHalfRef}
                d="M500 0.75H990.25Q999.25 0.75 999.25 16.75V483.25Q999.25 499.25 990.25 499.25H500"
                stroke="#594CE9"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>

            {/* Internal Vertical & Horizontal Animated Dividers matching live .items_vOne/vTwo/hOne */}
            <svg
              width="2"
              height="100"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 left-[33.3%] z-10 h-full w-[2px]"
              aria-hidden="true"
            >
              <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
              <path
                ref={boxVOneRef}
                d="M1 0V100"
                stroke="#594CE9"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>
            <svg
              width="2"
              height="100"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 left-[66.6%] z-10 h-full w-[2px]"
              aria-hidden="true"
            >
              <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
              <path
                ref={boxVTwoRef}
                d="M1 0V100"
                stroke="#594CE9"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>
            <svg
              width="100"
              height="2"
              viewBox="0 0 100 2"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-1/2 z-10 w-full h-[2px]"
              aria-hidden="true"
            >
              <path d="M0 1H100" stroke="#EBEBEB" strokeWidth="2" />
              <path
                ref={boxHOneRef}
                d="M0 1H100"
                stroke="#594CE9"
                strokeWidth="2"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
              />
            </svg>

            <div className="grid grid-cols-3 rounded-[0.83333vw] overflow-hidden">
              {WHY_HYPERBOLIC_CONTENT.pillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="relative flex flex-col justify-between p-[2.77778vw] min-h-[24.5vw]"
                >
                  <div className="flex h-[4.44444vw] w-[4.44444vw] items-center justify-center rounded-[0.83333vw] bg-[#F5F5F5]">
                    {pillar.iconSrc && (
                      <img
                        src={pillar.iconSrc}
                        alt=""
                        className="h-[1.85vw] w-[1.85vw] object-contain"
                      />
                    )}
                  </div>

                  <div className="mt-[5.41667vw]">
                    <h4 className="font-display text-[1.66667vw] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C]">
                      {pillar.title}
                    </h4>
                    <p className="mt-[0.83333vw] text-[1.11111vw] leading-[1.25] tracking-[-0.02em] text-[#5C5C5C]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
              <div aria-hidden="true" className="min-h-[24.5vw] bg-white" />
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Swipeable Slider matching live-mobile-why.png */}
        <div className="md:hidden w-screen overflow-x-clip">
          <div className="flex overflow-x-auto snap-x snap-mandatory px-[var(--layout-margin)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {WHY_HYPERBOLIC_CONTENT.pillars.map((pillar) => (
              <article
                key={`mob-${pillar.id}`}
                className="snap-start shrink-0 w-[87.1795vw] min-h-[76.9231vw] mr-[2.05128vw] last:mr-0 rounded-[2.05128vw] border border-[#594CE9] bg-white p-[6.15385vw] flex flex-col justify-between"
              >
                <div className="flex h-[12.3077vw] w-[12.3077vw] items-center justify-center rounded-[2.05128vw] bg-[#F5F5F5]">
                  {pillar.iconSrc && (
                    <img
                      src={pillar.iconSrc}
                      alt=""
                      className="h-[6.15vw] w-[6.15vw] object-contain"
                    />
                  )}
                </div>

                <div className="mt-8">
                  <h4 className="font-display text-[6.15385vw] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C]">
                    {pillar.title}
                  </h4>
                  <p className="mt-[2.56vw] text-[3.33333vw] leading-[1.3] tracking-[-0.02em] text-[#5C5C5C]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM STAGE: Exact Live 7x7 (49-Tile) GPU Matrix with Active Spinning Fans & Internal SVG Bus */}
      <div
        ref={gridTwoRef}
        aria-hidden="true"
        className="relative mt-[23.5897vw] md:mt-[13.8889vw] w-screen overflow-x-clip select-none pointer-events-none"
      >
        {/* Connecting Vertical Stem down from 5-Card Box into Center of Grid */}
        <svg
          width="2"
          height="100"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[23.5897vw] md:-translate-y-[13.8889vw] h-[24.1026vw] md:h-[16.8056vw] w-[2px]"
        >
          <path d="M1 0V100" stroke="#EBEBEB" strokeWidth="2" />
          <path
            ref={matrixPathInRef}
            d="M1 0V100"
            stroke="#594CE9"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
        </svg>

        {/* Desktop 7x7 GPU Matrix */}
        <div
          className="hidden md:grid relative -ml-[6.45833vw] gap-[0.55556vw]"
          style={{
            width:
              "calc(14 * var(--layout-column-width) + 13 * var(--layout-columns-gap))",
            height: "calc(7 * 6.59722vw + 6 * 0.55556vw)",
            gridTemplateColumns: "repeat(7, 1fr)",
            gridTemplateRows: "repeat(7, 1fr)",
          }}
        >
          <InternalClusterPaths
            cols={7}
            rows={7}
            vStrokeRefs={matrixBusVRefs}
            hStrokeRefs={matrixBusHRefs}
          />
          {MATRIX_TILES.map((tile, idx) => (
            <GpuWireframeTile
              key={`matrix-${idx}`}
              kind={tile.kind}
              tileRef={(el) => {
                matrixTileRefs.current[idx] = el;
              }}
            />
          ))}
        </div>

        {/* Mobile Bottom Splitter Handle & Compact 2x3 Cluster */}
        <div className="md:hidden px-[var(--layout-margin)]">
          <svg
            viewBox="0 0 180 50"
            fill="none"
            preserveAspectRatio="none"
            className="mx-auto block w-[44.1026vw] h-[12.8205vw]"
          >
            <path
              d="M1 50V22Q1 12 16 12H164Q179 12 179 22V50"
              stroke="#EBEBEB"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={mobileOutHandleLeftRef}
              d="M90 12H16Q1 12 1 22V50"
              stroke="#594CE9"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
            <path
              ref={mobileOutHandleRightRef}
              d="M90 12H164Q179 12 179 22V50"
              stroke="#594CE9"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>
          <div className="relative grid grid-cols-2 gap-[var(--layout-columns-gap)] -mt-[2.5641vw]">
            {LEFT_CLUSTER_TILES.map((kind, i) => (
              <GpuWireframeTile
                key={`mob-out-${i}`}
                kind={kind}
                tileRef={(el) => {
                  mobileOutTileRefs.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
