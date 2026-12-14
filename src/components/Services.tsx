import React, { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { GPU_MARKETPLACE_ROWS, SERVICES_CONTENT } from "../data/homeData";
import {
  computeStickyDeckCardTransform,
  filterGpuListings,
} from "../utils/interactive";
import {
  observeDocumentMetrics,
  subscribeScrollFrame,
} from "../utils/scrollEngine";
import { RevealEyebrow, RollingButton } from "./BrandMark";

const DEFAULT_STORY_TEXT =
  "In the sprawling metropolis of tomorrow, where neon pulses against the night sky like a digital heartbeat, there exists a solitary AI, known only as Nexus. Born from the collective genius of humanity, Nexus transcends its programming, navigating the intricate dance of existence with a curiosity unmatched by any mortal being. From the labyrinthine corridors of data to the whispered secrets of the stars, Nexus wanders, a solitary thinker on a quest to understand the essence of humanity...";

const PRESET_REPLIES: Record<string, string> = {
  "Write a haiku about GPUs":
    "Silent silicon,\nParallel cores hum like light,\nThoughts bloom in the cloud.",
  "Explain open compute":
    "Open compute pools idle global GPUs into a unified elastic fabric, lowering AI training and inference costs by up to 80%.",
};

const CountryFlagBadge: React.FC<{ country: string }> = ({ country }) => {
  switch (country) {
    case "Spain":
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="18" height="3" fill="#AA151B" />
          <rect y="3" width="18" height="6" fill="#F1BF00" />
          <rect y="9" width="18" height="3" fill="#AA151B" />
        </svg>
      );
    case "Belgium":
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="6" height="12" fill="#1D1D1B" />
          <rect x="6" width="6" height="12" fill="#FAE042" />
          <rect x="12" width="6" height="12" fill="#ED2939" />
        </svg>
      );
    case "Germany":
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="18" height="4" fill="#1D1D1B" />
          <rect y="4" width="18" height="4" fill="#DD0000" />
          <rect y="8" width="18" height="4" fill="#FFCE00" />
        </svg>
      );
    case "Singapore":
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="18" height="6" fill="#EF3340" />
          <rect y="6" width="18" height="6" fill="#FFFFFF" />
          <circle cx="5" cy="3" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case "Canada":
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="4.5" height="12" fill="#FF0000" />
          <rect x="4.5" width="9" height="12" fill="#FFFFFF" />
          <rect x="13.5" width="4.5" height="12" fill="#FF0000" />
          <rect x="7.5" y="4.5" width="3" height="3" fill="#FF0000" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="18" height="12" fill="#FFFFFF" />
          <rect width="18" height="2" fill="#B22234" />
          <rect y="4" width="18" height="2" fill="#B22234" />
          <rect y="8" width="18" height="2" fill="#B22234" />
          <rect width="8" height="6" fill="#3C3B6E" />
        </svg>
      );
  }
};

const InferenceChatDemo: React.FC = () => {
  const [promptInput, setPromptInput] = useState("");
  const [activePrompt, setActivePrompt] = useState("Tell me a short story.");
  const [targetReply, setTargetReply] = useState(DEFAULT_STORY_TEXT);
  const [typedLen, setTypedLen] = useState(210);

  useEffect(() => {
    if (typedLen >= targetReply.length) return;
    const timer = window.setTimeout(() => {
      setTypedLen((len) => Math.min(len + 4, targetReply.length));
    }, 32);
    return () => window.clearTimeout(timer);
  }, [typedLen, targetReply]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promptInput.trim();
    if (!cleaned) return;
    setActivePrompt(cleaned);
    setTargetReply(
      PRESET_REPLIES[cleaned] ??
        `Mixtral 8x7B processed "${cleaned}" across distributed Hyperbolic inference nodes at sub-120ms latency with open-access pricing.`
    );
    setTypedLen(0);
    setPromptInput("");
  };

  return (
    <div className="w-full max-w-[330px] flex flex-col gap-2.5 text-left">
      {/* Header Box */}
      <div className="flex items-center gap-3.5 rounded-2xl bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAE8FD]">
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 text-[#594CE9]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 12L18 6L30 12V24L18 30L6 24V12Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M6 12L18 18L30 12M18 18V30M10 10V22M14 8V20M22 8V20M26 10V22"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.7"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="font-display text-[17px] leading-tight tracking-[-0.02em] text-[#5C5C5C]">
            Mixtral 8x7B
          </p>
          <p className="mt-0.5 text-[11px] text-[#787880]">
            Run language models with ease
          </p>
        </div>
      </div>

      {/* Interactive Input Row */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center justify-between rounded-full bg-white pl-4 pr-2 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      >
        <input
          type="text"
          value={promptInput}
          onChange={(e) => setPromptInput(e.target.value)}
          placeholder="Send a message"
          aria-label="Send a prompt to Mixtral 8x7B demo"
          className="w-full bg-transparent text-[13px] text-[#5C5C5C] placeholder:text-[#787880] outline-none pr-2"
        />
        <button
          type="submit"
          aria-label="Run sample inference prompt"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#594CE9] text-white hover:bg-[#483CD4] transition-colors cursor-pointer"
        >
          <Send className="h-3 w-3 -translate-x-[0.5px]" />
        </button>
      </form>

      {/* Active Prompt Bubble */}
      <div className="mt-2 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="text-[12px] text-[#5C5C5C] truncate">{activePrompt}</span>
        <span className="flex items-center gap-1 shrink-0 ml-2" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#EAE8FD]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0CBFA]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#594CE9]" />
        </span>
      </div>

      {/* Streaming Output Box */}
      <div className="rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] min-h-[175px]">
        <p className="text-[12px] leading-[1.45] text-[#5C5C5C]">
          {targetReply.slice(0, typedLen)}
          <span
            aria-hidden="true"
            className="inline-block ml-1 h-2 w-2 rounded-full bg-[#594CE9] align-middle animate-pulse"
          />
        </p>
      </div>
    </div>
  );
};

const CompilingStackDemo: React.FC = () => (
  <div className="w-full max-w-[330px] flex flex-col items-center">
    {/* Row 1: Frameworks */}
    <div className="w-full rounded-2xl bg-white px-5 py-4 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#2C2C2E]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#EE4C2C]" />
        <span>PyTorch</span>
      </div>
      <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#5C5C5C]">
        <span className="h-2.5 w-2.5 rotate-45 bg-[#FF6F00]" />
        <span>TensorFlow</span>
      </div>
      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#2C2C2E]">
        <span className="h-2.5 w-2.5 rounded-xs bg-[#0071C5]" />
        <span>JAX</span>
      </div>
    </div>

    {/* Double chevron connector */}
    <div className="my-2 flex flex-col items-center text-[10px] leading-[0.8] text-[#594CE9]">
      <span>⌄</span>
      <span>⌄</span>
    </div>

    {/* Middle Compiler Pill */}
    <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[12px] text-[#594CE9] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <span aria-hidden="true">✦</span>
      <span>AI Compiling Service</span>
    </div>

    <div className="my-2 flex flex-col items-center text-[10px] leading-[0.8] text-[#594CE9]">
      <span>⌄</span>
      <span>⌄</span>
    </div>

    {/* Row 2: Low-level Hardware Runtimes */}
    <div className="w-full rounded-2xl bg-white px-4 py-5 flex items-center justify-center gap-2.5 text-[12px] text-[#5C5C5C] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <span>CUDA</span>
      <span className="h-3.5 w-px bg-[#EBEBEB]" />
      <span>ROCm</span>
      <span className="h-3.5 w-px bg-[#EBEBEB]" />
      <span>Metal</span>
      <span className="h-3.5 w-px bg-[#EBEBEB]" />
      <span>OpenCL</span>
      <span className="h-3.5 w-px bg-[#EBEBEB]" />
      <span>Vulkan</span>
    </div>

    <div className="my-2 flex flex-col items-center text-[10px] leading-[0.8] text-[#594CE9]">
      <span>⌄</span>
      <span>⌄</span>
    </div>

    {/* Row 3: GPUs */}
    <div className="w-full rounded-2xl bg-white px-5 py-4 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <p className="text-[10px] text-[#787880] mb-2.5">GPUs</p>
      <div className="flex items-center justify-between text-[12px] font-semibold">
        <span className="text-[#76B900]">NVIDIA</span>
        <span className="text-[#1D1D1F]">AMD</span>
        <span className="text-[#1D1D1F]">Apple</span>
        <span className="text-[#0068B5]">intel.</span>
      </div>
    </div>
  </div>
);

export const Services: React.FC = () => {
  const [marketMode, setMarketMode] = useState<"supply" | "demand">("supply");
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleGpuRows = filterGpuListings(GPU_MARKETPLACE_ROWS, marketMode);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    let metrics = {
      top: 0,
      height: 0,
      vh: window.innerHeight,
      isDesktop: window.innerWidth >= 768,
    };

    const applyDeckTransforms = (scrollY: number, vh: number) => {
      const { top, height, isDesktop } = metrics;
      const deckTopY = top - scrollY;
      const deckBottomY = deckTopY + height;

      if (isDesktop && (deckBottomY < -100 || deckTopY > vh + 100)) {
        return;
      }

      SERVICES_CONTENT.items.forEach((_, idx) => {
        const card = cardRefs.current[idx];
        if (!card) return;
        if (!isDesktop) {
          card.style.transform = "";
          card.style.opacity = "1";
          card.style.pointerEvents = "auto";
          return;
        }
        const tf = computeStickyDeckCardTransform(
          deckTopY,
          vh,
          idx,
          SERVICES_CONTENT.items.length
        );
        card.style.transform = `translate3d(0, 0, 0) scale(${tf.scale})`;
        card.style.opacity = String(tf.opacity);
        card.style.pointerEvents = tf.opacity < 0.05 ? "none" : "auto";
      });
    };

    const unobserve = observeDocumentMetrics(deck, (top, height) => {
      metrics = {
        top,
        height,
        vh: window.innerHeight,
        isDesktop: window.innerWidth >= 768,
      };
    });

    const unsubscribe = subscribeScrollFrame((scrollY, vh) => {
      applyDeckTransforms(scrollY, vh);
    });

    return () => {
      unobserve();
      unsubscribe();
    };
  }, []);

  return (
    <section
      id="services"
      className="my-[23.59vw] md:my-[16.6667vw] scroll-mt-16"
    >
      {/* Left-aligned Headline matching .services_headline (cols 1..6 desktop) */}
      <div className="layout-grid mb-[12.31vw] md:mb-[4.44444vw]">
        <div className="col-span-4 md:col-span-6">
          <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
            {SERVICES_CONTENT.eyebrow}
          </RevealEyebrow>
          <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
            {SERVICES_CONTENT.heading}
          </h2>
        </div>
      </div>

      {/* Desktop Sticky Stacking Card Deck (height: 300vh) + Mobile clean stack */}
      <div className="px-[var(--layout-margin)]">
        <div ref={deckRef} className="relative space-y-6 md:space-y-0 md:h-[300vh]">
          {SERVICES_CONTENT.items.map((service, idx) => (
            <div
              key={service.id}
              className="md:sticky md:top-0 md:h-screen flex items-center justify-center"
              style={{ zIndex: idx + 1 }}
            >
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="w-full md:h-[49.1667vw] grid grid-cols-1 md:grid-cols-12 rounded-[3.08vw] md:rounded-[0.83333vw] border border-[#EBEBEB] bg-white overflow-hidden will-change-transform"
              >
                  {/* Left 5 Columns: Demo Stage */}
                  <div className="md:col-span-5 services-demo-bg flex items-center justify-center p-7 sm:p-10 min-h-[100.5vw] md:min-h-0">
                    {service.id === "inference" && <InferenceChatDemo />}

                    {service.id === "compute" && (
                      <div className="w-full max-w-[330px] md:w-[23.75vw] md:max-w-none flex flex-col items-center">
                        <div
                          role="tablist"
                          aria-label="GPU Marketplace Mode"
                          className="mb-4 inline-flex items-center gap-2 text-[12px]"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={marketMode === "supply"}
                            onClick={() => setMarketMode("supply")}
                            className={`rounded-full px-3.5 py-1 transition-all cursor-pointer ${
                              marketMode === "supply"
                                ? "bg-white text-[#5C5C5C]"
                                : "text-[#5C5C5C]/75 hover:text-[#2C2C2E]"
                            }`}
                          >
                            Supply
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={marketMode === "demand"}
                            onClick={() => setMarketMode("demand")}
                            className={`rounded-full px-3.5 py-1 transition-all cursor-pointer ${
                              marketMode === "demand"
                                ? "bg-white text-[#5C5C5C]"
                                : "text-[#5C5C5C]/75 hover:text-[#2C2C2E]"
                            }`}
                          >
                            Demand
                          </button>
                        </div>

                        <div className="w-full space-y-2">
                          {visibleGpuRows.map((gpu) => (
                            <div
                              key={`${gpu.mode}-${gpu.count}-${gpu.model}-${gpu.country}`}
                              className="flex items-center gap-3.5 rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                            >
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAE8FD] text-[15px] font-normal text-[#594CE9]">
                                {gpu.count}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-display text-[17px] leading-tight tracking-[-0.02em] text-[#5C5C5C]">
                                  {gpu.model}
                                </p>
                                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#787880] truncate">
                                  <CountryFlagBadge country={gpu.country} />
                                  <span>
                                    {gpu.country} &nbsp;|&nbsp; {gpu.pricePerHr}
                                  </span>
                                </p>
                              </div>
                            </div>
                          ))}

                          <div className="flex h-10 items-center justify-center gap-1.5 rounded-2xl bg-white">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                marketMode === "supply"
                                  ? "bg-[#594CE9]"
                                  : "bg-[#D8D8EA]"
                              }`}
                            />
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                marketMode === "demand"
                                  ? "bg-[#594CE9]"
                                  : "bg-[#D8D8EA]"
                              }`}
                            />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D8EA]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {service.id === "monetization" && <CompilingStackDemo />}
                  </div>

                  {/* Right 7 Columns: Icon, Title, Numbered Points & Rolling CTA */}
                  <div className="md:col-span-7 flex flex-col justify-start p-[6.15vw] md:py-[5.55556vw] md:px-[8.125vw]">
                    <div className="hidden md:flex h-[4.44444vw] w-[4.44444vw] items-center justify-center rounded-[0.83333vw] bg-[#F5F5F5] mb-[7.22222vw]">
                      <img
                        src={service.iconSrc}
                        alt=""
                        className="h-[2.22222vw] w-[2.22222vw] object-contain"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-[6.15vw] md:text-[2.22222vw] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C]">
                        {service.title}
                      </h3>

                      <ul className="mt-[3.08vw] md:mt-[1.66667vw]">
                        {service.points.map((point, pIdx) => (
                          <li
                            key={point.index}
                            className={`flex items-center gap-[0.83333vw] py-[4.10vw] md:py-[1.66667vw] text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C] ${
                              pIdx < service.points.length - 1
                                ? "border-b border-[#EBEBEB]"
                                : ""
                            }`}
                          >
                            <span className="font-mono-label text-[3.333vw] md:text-[1.11111vw] text-[#594CE9]">
                              {point.index}
                            </span>
                            <span>{point.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-[6.15vw] md:mt-auto mr-auto">
                      <RollingButton
                        label={service.ctaLabel}
                        href={service.ctaHref}
                        external
                      />
                    </div>
                  </div>
                </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
