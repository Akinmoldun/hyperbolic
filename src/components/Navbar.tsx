import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SITE_CONFIG } from "../config/siteConfig";
import { computeNavScrollState } from "../utils/interactive";
import { smoothScrollTo, subscribeScrollFrame } from "../utils/scrollEngine";
import {
  GridToggleIcon,
  HyperbolicHeaderMorphLogo,
  RollingButton,
} from "./BrandMark";

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);

  const prevScrollRef = useRef<number>(0);
  const hiddenRef = useRef<boolean>(false);
  const compactRef = useRef<boolean>(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    return subscribeScrollFrame((scrollY) => {
      const next = computeNavScrollState(
        scrollY,
        prevScrollRef.current,
        hiddenRef.current
      );
      prevScrollRef.current = scrollY;

      if (next.isCompact !== compactRef.current) {
        compactRef.current = next.isCompact;
        setCompact(next.isCompact);
      }
      if (next.isHidden !== hiddenRef.current) {
        hiddenRef.current = next.isHidden;
        setHidden(next.isHidden);
      }
    });
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  const handleSmartLink = (
    e: React.MouseEvent,
    href: string,
    external?: boolean
  ) => {
    if (href === "#") {
      e.preventDefault();
      setDrawerOpen(false);
      return;
    }
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return;
    }
    e.preventDefault();
    setDrawerOpen(false);
    const [pathPart, hashPart] = href.split("#");
    const targetPath = pathPart || "/";
    if (location.pathname === targetPath && hashPart) {
      const targetEl = document.getElementById(hashPart);
      if (targetEl) {
        smoothScrollTo(targetEl);
      }
      return;
    }
    navigate(href);
  };

  return (
    <header
      className={`hb-header fixed inset-x-0 top-0 z-50 pointer-events-none ${
        hidden && !drawerOpen ? "is-hidden" : ""
      }`}
    >
      <div className="layout-grid relative z-50 items-center md:items-start py-[var(--layout-margin)]">
        {/* Left: Persistent single-SVG logo morph (full wordmark at top -> #EBEBEB circle bowtie on scroll) */}
        <div className="col-span-2 md:col-span-3 pointer-events-auto flex items-center">
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                smoothScrollTo(0);
              }
            }}
            aria-label="Hyperbolic Home"
            className="inline-flex items-center"
          >
            <HyperbolicHeaderMorphLogo compact={compact} />
          </Link>
        </div>

        {/* Center nav links on desktop aligned to cols 7..10 with Studio Freight pill + icon hover */}
        <div className="hidden md:flex md:col-start-7 md:col-span-4 pointer-events-auto items-center h-full">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-[3.88889vw] text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C]"
          >
            {SITE_CONFIG.topNavLinks.map((item) => (
              <div key={item.label} className="hb-nav-item">
                {item.iconSrc && (
                  <div className="hb-nav-item-icon" aria-hidden="true">
                    <img
                      src={item.iconSrc}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <a
                  href={item.href}
                  onClick={(e) => handleSmartLink(e, item.href)}
                  className="whitespace-nowrap shrink-0 hover:text-[#2C2C2E]"
                >
                  {item.label}
                </a>
              </div>
            ))}
          </nav>
        </div>

        {/* Right Actions: Launch App #EBEBEB pill + Grid toggle circle button (cols 11..12) */}
        <div className="col-span-2 md:col-start-11 md:col-span-2 pointer-events-auto flex items-center justify-end gap-[2.05vw] md:gap-[0.55556vw]">
          <RollingButton
            label={SITE_CONFIG.launchAppLabel}
            href={SITE_CONFIG.launchAppHref}
            variant="light"
            className="h-[9.23vw] px-[4.10vw] md:h-[2.5vw] md:px-[1.11111vw] text-[3.333vw] md:text-[1.11111vw]"
          />
          <button
            type="button"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="flex h-[9.23vw] w-[9.23vw] md:h-[2.5vw] md:w-[2.5vw] shrink-0 items-center justify-center rounded-full bg-[#EBEBEB] hover:bg-[#EAE8FD] transition-colors cursor-pointer"
          >
            <GridToggleIcon open={drawerOpen} />
          </button>
        </div>
      </div>

      {/* Borderless Stacked White Floating Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/28 pointer-events-auto"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto fixed right-[var(--layout-margin)] top-[68px] z-50 w-[min(390px,calc(100vw-2*var(--layout-margin)))] space-y-2"
            >
              {SITE_CONFIG.drawerSections.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl bg-white p-4 shadow-[0_6px_28px_rgba(16,18,28,0.08)]"
                >
                  <a
                    href={section.href}
                    onClick={(e) => handleSmartLink(e, section.href)}
                    className="flex items-center gap-2.5 text-[15px] text-[#5C5C5C] hover:text-[#594CE9] transition-colors"
                  >
                    {section.iconSrc && (
                      <img src={section.iconSrc} alt="" className="h-4 w-4 opacity-80" />
                    )}
                    <span>{section.title}</span>
                  </a>

                  {section.anchors && section.anchors.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {section.anchors.map((anchor) => (
                        <a
                          key={anchor.label}
                          href={anchor.href}
                          onClick={(e) => handleSmartLink(e, anchor.href)}
                          className="rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[12px] text-[#5C5C5C] hover:bg-[#EAE8FD] hover:text-[#594CE9] transition-colors"
                        >
                          {anchor.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom left circular social pills directly under drawer stack */}
              <div className="flex items-center justify-start gap-2 pt-1">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Hyperbolic Discord"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_4px_16px_rgba(16,18,28,0.08)] hover:scale-105 transition-transform"
                >
                  <img src="/images/icons/discord.svg" alt="" className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Hyperbolic X"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[13px] font-medium text-[#594CE9] shadow-[0_4px_16px_rgba(16,18,28,0.08)] hover:scale-105 transition-transform"
                >
                  𝕏
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
