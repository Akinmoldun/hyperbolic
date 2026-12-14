import React from "react";
import { LATEST_UPDATES_CONTENT } from "../data/homeData";
import { RevealEyebrow } from "./BrandMark";

export const LatestUpdates: React.FC = () => {
  return (
    <section
      id="updates"
      className="px-[var(--layout-margin)] mt-[23.59vw] mb-[23.59vw] md:mt-[16.6667vw] md:mb-0 scroll-mt-16"
    >
      <div>
        <RevealEyebrow className="mb-[2.05vw] md:mb-[0.48611vw]">
          {LATEST_UPDATES_CONTENT.eyebrow}
        </RevealEyebrow>
        <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
          {LATEST_UPDATES_CONTENT.heading}
        </h2>
      </div>

      <div className="mt-[12.31vw] md:mt-[4.44444vw]">
        {LATEST_UPDATES_CONTENT.items.map((article) => (
          <a
            key={article.title}
            href={article.href}
            onClick={(e) => {
              if (article.href === "#") e.preventDefault();
            }}
            className="group relative grid grid-cols-4 md:grid-cols-12 items-start md:items-center gap-x-[var(--layout-columns-gap)] gap-y-[3.08vw] md:gap-y-0 border-t border-[#EBEBEB] py-[4.10vw] px-0 md:p-[1.11111vw] transition-colors"
          >
            {/* Hover top purple line sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-[#594CE9] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
            />

            <p className="col-span-3 col-start-2 md:col-start-1 md:col-span-6 text-[3.333vw] md:text-[1.11111vw] leading-[1.2] tracking-[-0.02em] text-[#5C5C5C] group-hover:text-[#594CE9] transition-colors">
              {article.title}
            </p>
            <span className="col-span-1 col-start-2 md:col-start-7 md:col-span-2 text-[3.333vw] md:text-[1.11111vw] text-[#5C5C5C]/50">
              {article.category}
            </span>
            <span className="col-span-2 md:col-span-2 text-[3.333vw] md:text-[1.11111vw] text-[#5C5C5C]/50">
              {article.date}
            </span>
            <div className="col-span-1 col-start-1 row-start-1 row-span-2 md:row-span-1 md:col-start-12 md:col-span-1 h-[12.31vw] md:h-[3.33333vw] flex justify-start md:justify-end">
              <div className="w-[18.46vw] md:w-[5vw] h-full rounded-[2.05vw] md:rounded-[0.55556vw] overflow-hidden shrink-0">
                <img
                  src={article.thumbnailSrc}
                  alt=""
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
