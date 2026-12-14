import React from "react";
import { Link } from "react-router-dom";
import { LEGAL_DOCUMENTS } from "../data/legalData";

interface LegalPageProps {
  docKey: "privacy" | "terms" | "faq";
}

export const LegalPage: React.FC<LegalPageProps> = ({ docKey }) => {
  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <main className="mx-auto max-w-[820px] px-5 sm:px-8 pt-32 pb-24">
      <Link
        to="/"
        className="inline-block text-[13px] text-[#594CE9] hover:underline mb-6"
      >
        ← Back to Home
      </Link>
      <h1 className="font-display text-[36px] sm:text-[48px] font-normal leading-[1.02] tracking-[-0.03em] text-[#5C5C5C]">
        {doc.title}
      </h1>
      <p className="mt-3 text-[13px] text-[#787880]">{doc.updatedAt}</p>

      <div className="mt-10 space-y-8 border-t border-[#E5E5EA] pt-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-2.5">
            <h2 className="font-display text-[22px] font-normal tracking-[-0.02em] text-[#5C5C5C]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-[15px] leading-[1.55] text-[#5C5C5C]">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
};
