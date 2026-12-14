import React from "react";
import { END_CTA_CONTENT } from "../data/homeData";
import { PrefooterRhythmGraphic, RollingButton } from "./BrandMark";

export const EndCta: React.FC = () => {
  return (
    <section className="mt-[23.59vw] pb-[16.41vw] md:mt-[16.6667vw] md:pb-[4.44444vw]">
      <div className="layout-grid">
        {/* Signature Prefooter 3-Cluster Purple Indicator + Bottom Hairline Divider */}
        <div className="col-span-4 md:col-span-12 border-b border-[#EBEBEB] pb-[6.15vw] md:pb-[1.66667vw] text-[#594CE9]">
          <PrefooterRhythmGraphic />
        </div>

        {/* Right-aligned CTA copy spanning cols 7..12 */}
        <div className="col-span-4 md:col-start-7 md:col-span-6 pt-[4.10vw] md:pt-[1.66667vw]">
          <h2 className="font-display text-[8.205vw] md:text-[3.33333vw] font-normal leading-[1.2] md:leading-[1] tracking-[-0.03em] text-[#5C5C5C]">
            {END_CTA_CONTENT.heading}
          </h2>
          <RollingButton
            label={END_CTA_CONTENT.ctaLabel}
            href={END_CTA_CONTENT.ctaHref}
            className="mt-[4.10vw] md:mt-[1.66667vw]"
          />
        </div>
      </div>
    </section>
  );
};
