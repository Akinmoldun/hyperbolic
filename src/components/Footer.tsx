import React, { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/siteConfig";
import {
  computeElementScrollProgress,
  computeFooterTraceState,
  validateNewsletterEmail,
} from "../utils/interactive";
import {
  observeDocumentMetrics,
  subscribeScrollFrame,
} from "../utils/scrollEngine";
import {
  FooterAsymptoteRefs,
  FooterAsymptoteSvg,
  HyperbolicFullLogo,
} from "./BrandMark";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");

  const footerRef = useRef<HTMLElement>(null);
  const footerMetricsRef = useRef({ top: 9000, height: 680 });

  const vLineRef = useRef<SVGPathElement>(null);
  const hLineRef = useRef<SVGPathElement>(null);
  const curveTopRef = useRef<SVGPathElement>(null);
  const curveBottomRef = useRef<SVGPathElement>(null);
  const dot378Ref = useRef<SVGCircleElement>(null);
  const dot261Ref = useRef<SVGCircleElement>(null);
  const dot145Ref = useRef<SVGCircleElement>(null);
  const mobileHRef = useRef<SVGPathElement>(null);
  const mobileVRef = useRef<SVGPathElement>(null);
  const mobileC1Ref = useRef<SVGPathElement>(null);
  const mobileC2Ref = useRef<SVGPathElement>(null);

  const traceRefs: FooterAsymptoteRefs = {
    vLineRef,
    hLineRef,
    curveTopRef,
    curveBottomRef,
    dot378Ref,
    dot261Ref,
    dot145Ref,
    mobileHRef,
    mobileVRef,
    mobileC1Ref,
    mobileC2Ref,
  };

  useEffect(() => {
    const uMetrics = observeDocumentMetrics(footerRef.current, (top, height) => {
      footerMetricsRef.current = { top, height };
    });

    const setDash = (el: SVGPathElement | null, progress: number) => {
      if (el) el.style.strokeDashoffset = String(1 - progress);
    };

    const uScroll = subscribeScrollFrame((scrollY, vh) => {
      const { top, height } = footerMetricsRef.current;
      const p = computeElementScrollProgress(scrollY, vh, top, height, 0.96, 0.85);
      const trace = computeFooterTraceState(p);

      setDash(vLineRef.current, trace.lineProgress);
      setDash(hLineRef.current, trace.lineProgress);
      setDash(curveTopRef.current, trace.lineProgress);
      setDash(curveBottomRef.current, trace.lineProgress);

      setDash(mobileHRef.current, trace.lineProgress);
      setDash(mobileVRef.current, trace.lineProgress);
      setDash(mobileC1Ref.current, trace.lineProgress);
      setDash(mobileC2Ref.current, trace.lineProgress);

      if (dot378Ref.current) {
        dot378Ref.current.style.opacity = trace.dotRightActive ? "1" : "0";
      }
      if (dot261Ref.current) {
        dot261Ref.current.style.opacity = trace.dotMidActive ? "1" : "0";
      }
      if (dot145Ref.current) {
        dot145Ref.current.style.opacity = trace.dotLeftActive ? "1" : "0";
      }
    });

    return () => {
      uMetrics();
      uScroll();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateNewsletterEmail(email)) {
      setStatus("error");
      return;
    }
    setStatus("submitted");
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#F5F5F5] text-[#5C5C5C] overflow-hidden min-h-[176.67vw] md:min-h-[75.9804vh] flex flex-col justify-between"
    >
      {/* Exact Hyperbolic Asymptote Scroll-Drawn Trace Overlay */}
      <FooterAsymptoteSvg traceRefs={traceRefs} />

      {/* Top Left Full Purple Logo */}
      <div className="relative z-10 m-[5.64vw_4.10vw] md:m-[1.66667vw]">
        <Link to="/" aria-label="Hyperbolic Home" className="inline-block">
          <HyperbolicFullLogo className="w-[35.38vw] md:w-[12.8472vw] h-auto" />
        </Link>
      </div>

      {/* Bottom 12-Col Navigation + Newsletter + Attribution */}
      <nav
        aria-label="Footer Navigation"
        className="layout-grid relative z-10 pb-[var(--layout-margin)] gap-y-[6.15vw] md:gap-y-0"
      >
        {SITE_CONFIG.footerColumns.map((col, idx) => (
          <ul
            key={idx}
            className="col-span-2 flex flex-col items-start gap-[2.2vw] md:gap-[0.83333vw] h-[41.03vw] md:h-[15.2778vw] text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em]"
          >
            {col.links.map((item) => (
              <li key={item.label}>
                {item.href === "#" ? (
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hb-footer-link hover:text-[#594CE9] transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className="hb-footer-link hover:text-[#594CE9] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        ))}

        {/* Newsletter Input, Copyright & Builder Credit aligned to cols 7..10 */}
        <div className="col-span-4 md:col-span-4 flex flex-col justify-between md:h-[15.2778vw]">
          <div>
            <label
              htmlFor="footer-newsletter-email"
              className="block text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C] mb-2 md:mb-[0.55556vw]"
            >
              Newsletter
            </label>

            {status === "submitted" ? (
              <div
                role="status"
                className="flex h-11 md:h-[2.75vw] w-full md:w-[15.9722vw] items-center rounded-[0.55556vw] bg-white px-[1.11111vw] text-[3.333vw] md:text-[1.11111vw] text-[#594CE9] font-medium"
              >
                Thank you
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex items-stretch gap-1.5 md:gap-[0.48611vw]"
              >
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Your email"
                  aria-invalid={status === "error"}
                  className={`flex-1 md:flex-none md:w-[15.9722vw] rounded-[2.05vw] md:rounded-[0.55556vw] bg-white px-3.5 py-2.5 md:py-[0.76389vw] md:px-[1.11111vw] text-[3.333vw] md:text-[1.11111vw] text-[#2C2C2E] placeholder:text-[#787880] outline-none border transition-colors ${
                    status === "error"
                      ? "border-red-400"
                      : "border-transparent focus:border-[#594CE9]/40"
                  }`}
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex w-10 md:w-[2.5vw] shrink-0 items-center justify-center rounded-[2.05vw] md:rounded-[0.55556vw] bg-white text-[#5C5C5C] hover:text-[#594CE9] hover:bg-[#EAE8FD]/60 transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 md:h-[1.11111vw] md:w-[1.11111vw]" />
                </button>
              </form>
            )}

            {status === "error" && (
              <p className="mt-1.5 text-[11px] text-red-600">
                Please enter a valid email address.
              </p>
            )}
          </div>

          <div className="mt-6 md:mt-auto space-y-1 pr-12 md:pr-0 text-[3.333vw] md:text-[1.11111vw] text-[#5C5C5C]">
            <p>{SITE_CONFIG.copyright}</p>
            <p className="text-[3.08vw] md:text-[0.90278vw] text-[#787880] leading-[1.45]">
              <span>
                {SITE_CONFIG.authorAttribution.prefix}{" "}
                <a
                  href={SITE_CONFIG.authorAttribution.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#594CE9] hover:underline"
                >
                  {SITE_CONFIG.authorAttribution.name}
                </a>
              </span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">
                <a
                  href={SITE_CONFIG.authorAttribution.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#594CE9] transition-colors"
                >
                  GitHub
                </a>{" "}
                · MIT License
              </span>
            </p>
          </div>
        </div>
      </nav>
    </footer>
  );
};
