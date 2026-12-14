import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS_CONTENT } from "../data/homeData";
import { cycleTestimonialIndex } from "../utils/interactive";
import { DiamondCrosshair, RevealEyebrow } from "./BrandMark";

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const items = TESTIMONIALS_CONTENT.items;

  const scrollToMobileIndex = (idx: number) => {
    setActiveIndex(idx);
    const track = mobileTrackRef.current;
    if (!track) return;
    const child = track.children[idx] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  return (
    <section
      id="testimonials"
      className="px-[var(--layout-margin)] mt-[23.59vw] mb-[23.59vw] md:mt-[11.1111vw] md:mb-[16.6667vw] scroll-mt-16"
    >
      {/* Centered Header matching live 6-col measure */}
      <div className="mx-auto w-full md:w-[calc(6*var(--layout-column-width)+5*var(--layout-columns-gap))] text-center">
        <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
          {TESTIMONIALS_CONTENT.eyebrow}
        </RevealEyebrow>
        <h4 className="font-display text-[6.15vw] md:text-[1.66667vw] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C]">
          {TESTIMONIALS_CONTENT.heading}
        </h4>
      </div>

      {/* Desktop Smooth Interactive Horizontal Accordion (single persistent container per item -> smooth flex transition) */}
      <div className="hidden md:flex items-stretch gap-[var(--layout-columns-gap)] mt-[4.44444vw]">
        {items.map((item, idx) => {
          const isExpanded = idx === activeIndex;
          return (
            <div
              key={item.id}
              className={`hb-testimonial-item group ${
                isExpanded
                  ? "is-expanded"
                  : "hover:border-[#594CE9]"
              }`}
            >
              {/* Animated Left Indigo Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-[#594CE9] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: isExpanded ? "scaleY(1)" : "scaleY(0)" }}
              />

              {/* Collapsed Vertical Cover Layer */}
              <button
                type="button"
                aria-label={`Read testimonial from ${item.name}`}
                aria-expanded={isExpanded}
                onClick={() => setActiveIndex(idx)}
                className={`absolute inset-0 flex flex-col items-center justify-between p-[1.66667vw] cursor-pointer transition-opacity duration-300 ${
                  isExpanded
                    ? "opacity-0 pointer-events-none"
                    : "opacity-100"
                }`}
              >
                <DiamondCrosshair className="w-[2.22222vw] h-[2.22222vw] shrink-0" />
                <span className="writing-vertical text-[0.90278vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C] group-hover:text-[#594CE9] transition-colors whitespace-nowrap">
                  {item.name}
                </span>
              </button>

              {/* Expanded Editorial Quote Layer */}
              <div
                className={`relative h-full w-[63.1944vw] max-w-full flex flex-col justify-between transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded
                    ? "opacity-100 delay-150"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <h5 className="font-display text-[2.22222vw] font-normal leading-[1.12] tracking-[-0.03em] text-[#5C5C5C]">
                  {item.quote}
                </h5>

                <div className="flex items-stretch gap-[1.11111vw]">
                  <div className="w-[10.0694vw] h-[12.0139vw] rounded-[0.55556vw] overflow-hidden bg-[#EAEAF0] shrink-0">
                    <img
                      src={item.portraitSrc}
                      alt={item.name}
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="font-display text-[1.66667vw] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C] mb-[0.27778vw]">
                        {item.name}
                      </h4>
                      <div className="text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C]">
                        {item.roles.map((role) => (
                          <p key={role}>{role}</p>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-[0.83333vw] text-[0.90278vw] leading-[1.2] text-[#787880]">
                      {item.links.map((link, lIdx) => (
                        <React.Fragment key={link.label}>
                          {lIdx > 0 && (
                            <span className="h-[0.9em] w-px bg-[#EBEBEB]" />
                          )}
                          <a
                            href={link.href}
                            onClick={(e) => {
                              if (link.href === "#") e.preventDefault();
                            }}
                            className="hover:text-[#594CE9] transition-colors"
                          >
                            {link.label}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Small Screen Horizontal Scroll Cards matching exact live 81.03vw cards */}
      <div className="md:hidden mt-[12.31vw]">
        <div
          ref={mobileTrackRef}
          className="flex items-stretch -mx-[var(--layout-margin)] px-[var(--layout-margin)] overflow-x-auto snap-x snap-mandatory gap-[4.10vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`relative snap-start shrink-0 w-[81.0256vw] pl-[4.10256vw] min-h-[101.28vw] border-l flex flex-col justify-between transition-colors ${
                idx === activeIndex ? "border-[#594CE9]" : "border-[#EBEBEB]"
              }`}
            >
              <p className="font-display text-[5.128vw] font-normal leading-[1.15] tracking-[-0.02em] text-[#5C5C5C]">
                {item.quote}
              </p>

              <div className="mt-8 flex items-stretch gap-[3.59vw]">
                <img
                  src={item.portraitSrc}
                  alt={item.name}
                  className="w-[21.54vw] h-[25.64vw] rounded-[2.05vw] object-cover grayscale bg-[#EAEAF0] shrink-0"
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-[4.8vw] font-normal tracking-[-0.03em] text-[#5C5C5C]">
                      {item.name}
                    </h4>
                    <div className="mt-1 space-y-0.5 text-[3.333vw] text-[#5C5C5C]">
                      {item.roles.map((role) => (
                        <p key={role}>{role}</p>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-[3.1vw] text-[#787880]">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={(e) => {
                          if (link.href === "#") e.preventDefault();
                        }}
                        className="hover:text-[#594CE9]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Select ${item.name}`}
                onClick={() => scrollToMobileIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-6 bg-[#594CE9]" : "w-2 bg-[#D8D8DF]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                scrollToMobileIndex(
                  cycleTestimonialIndex(activeIndex, -1, items.length)
                )
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] text-[#5C5C5C] hover:border-[#594CE9] hover:text-[#594CE9] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                scrollToMobileIndex(
                  cycleTestimonialIndex(activeIndex, 1, items.length)
                )
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] text-[#5C5C5C] hover:border-[#594CE9] hover:text-[#594CE9] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
