import React, { useEffect, useRef, useState } from "react";
import {
  HERO_CONTENT,
  TRUSTED_BY_LOGOS,
  WHO_WE_ARE_CONTENT,
  WHO_WE_HELP_CONTENT,
} from "../data/homeData";
import {
  computeScrollStageProgress,
  getNextAccordionIndex,
} from "../utils/interactive";
import {
  observeDocumentMetrics,
  subscribeScrollFrame,
} from "../utils/scrollEngine";
import {
  CircleChevronIcon,
  DiamondCrosshair,
  HeroToTrustedCurve,
  HeroWireframeLogo,
  RevealEyebrow,
  RollingButton,
} from "./BrandMark";

export const HeroAndStickyGpu: React.FC = () => {
  // Match live initial state: index 0 ("Run Inference") expanded on first paint
  const [activeHeroIdx, setActiveHeroIdx] = useState<number>(0);
  const [isHoveringToggle, setIsHoveringToggle] = useState<boolean>(false);
  const [isHeroVisible, setIsHeroVisible] = useState<boolean>(true);
  const [activeHelpIdx, setActiveHelpIdx] = useState<number>(0);
  const [videoEnded, setVideoEnded] = useState<boolean>(false);

  const heroFoldRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);
  const curveDocTopRef = useRef<number | undefined>(undefined);
  const curveStrokeRef = useRef<SVGPathElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const wireframeInnerRef = useRef<HTMLDivElement>(null);
  const wireframeLogoRef = useRef<SVGSVGElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const foldEl = heroFoldRef.current;
    if (!foldEl || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsHeroVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 }
    );
    obs.observe(foldEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = curveRef.current;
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
    if (isHoveringToggle || !isHeroVisible) return;
    const timer = window.setTimeout(() => {
      setActiveHeroIdx((prev) => (prev + 1) % HERO_CONTENT.actions.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [activeHeroIdx, isHoveringToggle, isHeroVisible]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setVideoEnded(true);
      });
    }
  }, []);

  // Measure curve top outside scroll loop & drive compositor transforms via unified RAF loop
  useEffect(() => {
    const unmeasure = observeDocumentMetrics(curveRef.current, (top) => {
      curveDocTopRef.current = top;
    });

    const unscroll = subscribeScrollFrame((scrollY, vh) => {
      const { curveProgress, maskPositionPx, showLogo } =
        computeScrollStageProgress(scrollY, vh, curveDocTopRef.current);

      if (curtainRef.current) {
        curtainRef.current.style.transform = `translate3d(0, ${maskPositionPx}px, 0)`;
      }
      if (wireframeInnerRef.current) {
        wireframeInnerRef.current.style.transform = `translate3d(0, ${-maskPositionPx}px, 0)`;
      }
      if (curveStrokeRef.current) {
        curveStrokeRef.current.style.strokeDashoffset = String(1 - curveProgress);
      }
      if (wireframeLogoRef.current) {
        wireframeLogoRef.current.classList.toggle("is-visible", showLogo);
      }
    });

    return () => {
      unmeasure();
      unscroll();
    };
  }, []);

  const progressRatio =
    HERO_CONTENT.actions.length > 1
      ? activeHeroIdx / (HERO_CONTENT.actions.length - 1)
      : 0;

  return (
    <section className="relative bg-white overflow-x-clip">
      <div className="layout-grid relative">
        {/* LEFT COLUMN (Cols 1..5 desktop): Flush to viewport left x=0, NO outer overflow-hidden clip */}
        <div className="col-span-4 md:col-span-5 relative">
          {/* Mobile GPU Visual: flush from top under transparent header matching live-mobile-hero.png */}
          <div className="block md:hidden -mx-[var(--layout-margin)] h-[40vh] min-h-[250px] overflow-hidden mix-blend-darken">
            <img
              src="/images/photoreal-frame.png"
              alt="Hyperbolic GPU Compute Hardware"
              decoding="async"
              className="h-full w-full object-cover object-right"
            />
          </div>

          {/* Desktop Sticky Hardware Stage — NOT overflow-hidden so -left-[var(--layout-margin)] extends flush to x=0 */}
          <div className="hidden md:block sticky top-0 h-screen w-full">
            <div className="absolute inset-0 -left-[var(--layout-margin)] overflow-hidden mix-blend-darken">
              <div className="absolute inset-0">
                <img
                  src="/images/photoreal-frame.png"
                  alt="Hyperbolic Photorealistic GPU Hardware"
                  decoding="sync"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
                />
                {!videoEnded && (
                  <video
                    ref={videoRef}
                    src="/videos/photoreal-final-formatted.mp4"
                    poster="/images/photoreal-frame.png"
                    muted
                    playsInline
                    aria-hidden="true"
                    onEnded={() => setVideoEnded(true)}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
                  />
                )}
              </div>

              <div
                ref={curtainRef}
                aria-hidden="true"
                className="hb-hero-wireframe-curtain pointer-events-none absolute inset-0 bg-white overflow-hidden"
                style={{ transform: "translate3d(0, 100vh, 0)" }}
              >
                <div
                  ref={wireframeInnerRef}
                  className="hb-hero-wireframe-inner absolute inset-0"
                  style={{ transform: "translate3d(0, -100vh, 0)" }}
                >
                  <img
                    src="/images/wireframe.png"
                    alt=""
                    decoding="sync"
                    className="absolute inset-0 h-full w-full object-cover object-right"
                  />
                  <HeroWireframeLogo svgRef={wireframeLogoRef} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Cols 7..12 desktop) */}
        <div className="col-span-4 md:col-start-7 md:col-span-6 pb-[23.59vw] md:pb-[10.417vw]">
          {/* FIRST FOLD */}
          <div
            ref={heroFoldRef}
            className="flex flex-col justify-between min-h-[60vh] md:h-screen pt-[2.05vw] md:pt-[7.08333vw] pb-[var(--layout-margin)]"
          >
            <div className="md:w-[calc(5*var(--layout-column-width)+4*var(--layout-columns-gap))]">
              <h1 className="font-display text-[12.05vw] md:text-[3.33333vw] font-normal leading-[1] md:leading-[0.9] tracking-[-0.03em] text-[#5C5C5C]">
                <span className="block overflow-hidden">
                  <span className="hb-hero-line">{HERO_CONTENT.headingLine1}</span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    className="hb-hero-line"
                    style={{ animationDelay: "0.08s" }}
                  >
                    {HERO_CONTENT.headingLine2}
                  </span>
                </span>
              </h1>
              <p className="mt-[4.10vw] md:mt-[1.66667vw] md:max-w-[31.7361vw] text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C] overflow-hidden">
                <span
                  className="hb-hero-line"
                  style={{ animationDelay: "0.16s" }}
                >
                  {HERO_CONTENT.subtext}
                </span>
              </p>
            </div>

            {/* Continuous 2px Vertical Track Slider + 3 Interactive Action Rows */}
            <div
              onMouseEnter={() => setIsHoveringToggle(true)}
              onMouseLeave={() => setIsHoveringToggle(false)}
              className="mt-10 md:mt-0 grid grid-cols-[2px_auto] gap-[4.10vw] md:gap-[1.66667vw] items-end"
            >
              <div
                className="hb-hero-fade relative h-[41.02vw] md:h-[15.1389vw] w-[2px] bg-[#EBEBEB] [--toggle-travel:21.79487vw] md:[--toggle-travel:8.88889vw]"
                style={{ animationDelay: "0.26s" }}
              >
                <div
                  className="absolute left-0 right-0 top-0 h-[19.23vw] md:h-[6.25vw] bg-[#594CE9] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translate3d(0, calc(var(--toggle-travel) * ${progressRatio}), 0)`,
                  }}
                />
              </div>

              <div className="w-full md:w-[23.8889vw]">
                {HERO_CONTENT.actions.map((action, idx) => {
                  const isActive = activeHeroIdx === idx;
                  return (
                    <a
                      key={action.id}
                      href={action.href}
                      onClick={(e) => {
                        if (action.href === "#") e.preventDefault();
                      }}
                      onMouseEnter={() => setActiveHeroIdx(idx)}
                      onFocus={() => setActiveHeroIdx(idx)}
                      style={{ animationDelay: `${0.3 + idx * 0.08}s` }}
                      className={`hb-hero-fade block ${
                        idx > 0 ? "border-t border-[#EBEBEB]" : ""
                      }`}
                    >
                      <div
                        className={`flex items-center gap-[1.54vw] md:gap-[0.41667vw] w-full ${
                          idx === 0 ? "pt-0" : "pt-[4.10vw] md:pt-[1.66667vw]"
                        } pb-[2.05vw] md:pb-[0.83333vw]`}
                      >
                        <span className="font-display text-[4.10vw] md:text-[1.38889vw] leading-[1] tracking-[-0.02em] text-[#5C5C5C]">
                          {action.title}
                        </span>
                        <CircleChevronIcon active={isActive} />
                      </div>

                      <div className={`hb-accordion-grid ${isActive ? "is-open" : ""}`}>
                        <div>
                          <p
                            className={`${
                              idx === HERO_CONTENT.actions.length - 1
                                ? "pb-[2.05vw] md:pb-[0.83333vw]"
                                : "pb-[4.10vw] md:pb-[1.66667vw]"
                            } text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C]`}
                          >
                            {action.description}
                          </p>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* TRUSTED BY CURVE & MARQUEE */}
          <div
            ref={curveRef}
            className="relative mt-[23.59vw] mb-[23.59vw] md:mt-[4.86111vw] md:mb-0 md:h-[14.86111vw]"
          >
            <HeroToTrustedCurve
              strokePathRef={curveStrokeRef}
              className="absolute top-0 right-[calc(var(--layout-margin)*-1)] w-screen h-auto z-20"
            />

            <RevealEyebrow className="mt-[4.10vw] mb-[2.05vw] md:mt-[3.47222vw] md:mb-[0.55556vw]">
              Trusted by
            </RevealEyebrow>

            <div className="relative -mx-[var(--layout-margin)] md:ml-0 md:-mr-[var(--layout-margin)] overflow-hidden">
              <div className="animate-marquee items-center">
                {[...TRUSTED_BY_LOGOS, ...TRUSTED_BY_LOGOS].map((logo, idx) => (
                  <div
                    key={`${logo.name}-${idx}`}
                    className="flex items-center justify-center shrink-0 w-[44.87vw] h-[18.46vw] mr-[2.05vw] md:w-[15.625vw] md:h-[5vw] md:mr-[0.55556vw]"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      decoding="async"
                      className="max-h-full max-w-full object-contain opacity-85 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* WHO WE HELP ACCORDION */}
          <div
            id="who-we-help"
            className="mt-[23.59vw] mb-[23.59vw] md:mt-[8.33333vw] md:mb-0 scroll-mt-20"
          >
            <div>
              <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
                {WHO_WE_HELP_CONTENT.eyebrow}
              </RevealEyebrow>
              <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
                {WHO_WE_HELP_CONTENT.heading}
              </h2>
            </div>

            <div className="mt-[12.31vw] md:mt-[4.44444vw]">
              {WHO_WE_HELP_CONTENT.groups.map((group, idx) => {
                const isOpen = activeHelpIdx === idx;
                return (
                  <div key={group.index} className="relative">
                    <div
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -top-px h-[2px] bg-[#594CE9] origin-left transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                        isOpen ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setActiveHelpIdx((curr) =>
                          getNextAccordionIndex(curr, idx, true)
                        )
                      }
                      aria-expanded={isOpen}
                      className="relative flex w-full items-center border-t border-[#EBEBEB] py-[4.10vw] md:pt-[1.38889vw] md:pb-[1.66667vw] gap-[3.08vw] md:gap-[1.18056vw] text-left cursor-pointer group"
                    >
                      <span className="font-mono-label text-[3.333vw] md:text-[0.90278vw] text-[#787880] w-[5.64vw] md:w-[1.875vw] shrink-0">
                        {group.index}
                      </span>
                      <p
                        className={`font-display text-[5.128vw] md:text-[1.66667vw] leading-[1.2] tracking-[-0.03em] text-[#5C5C5C] group-hover:text-[#594CE9] transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? "md:translate-x-[4.86111vw]" : ""
                        }`}
                      >
                        {group.title}
                      </p>
                      <span className="ml-auto shrink-0">
                        <DiamondCrosshair
                          active={isOpen}
                          className="w-[6.15vw] h-[6.15vw] md:w-[2.22222vw] md:h-[2.22222vw]"
                        />
                      </span>
                    </button>

                    <div className={`hb-accordion-grid ${isOpen ? "is-open" : ""}`}>
                      <div>
                        <div className="pt-[2.05vw] pb-[6.15vw] md:p-[2.77778vw] md:pb-[4.44444vw] w-full md:w-[37.5vw] md:mx-auto">
                          <h4 className="font-display text-[5.128vw] md:text-[1.66667vw] font-normal leading-[1] md:leading-[1.2] tracking-[-0.03em] text-[#5C5C5C]">
                            {group.headline}
                          </h4>
                          <p className="mt-[4.10vw] md:mt-[1.11111vw] text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C]">
                            {group.body}
                            {group.inlineLink && (
                              <>
                                {" "}
                                <a
                                  href={group.inlineLink.href}
                                  onClick={(e) => {
                                    if (group.inlineLink?.href === "#")
                                      e.preventDefault();
                                  }}
                                  className="text-[#594CE9] underline underline-offset-2 hover:text-[#4A3DD8]"
                                >
                                  {group.inlineLink.label}
                                </a>{" "}
                                and expand your growth alongside Hyperbolic.
                              </>
                            )}
                          </p>
                          <RollingButton
                            label={group.ctaLabel}
                            href={group.ctaHref}
                            className="mt-[4.10vw] md:mt-[1.66667vw]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* WHO WE ARE */}
          <div id="team" className="mt-[23.08vw] md:mt-[16.66667vw] scroll-mt-20">
            <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
              {WHO_WE_ARE_CONTENT.eyebrow}
            </RevealEyebrow>
            <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
              {WHO_WE_ARE_CONTENT.heading}
            </h2>
            <p className="mt-[4.10vw] md:mt-[1.66667vw] max-w-[87.95vw] md:max-w-[39.8611vw] text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C]">
              {WHO_WE_ARE_CONTENT.body}
            </p>
            <RollingButton
              label={WHO_WE_ARE_CONTENT.ctaLabel}
              href={WHO_WE_ARE_CONTENT.ctaHref}
              className="mt-[4.10vw] md:mt-[1.66667vw]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
