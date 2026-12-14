import React from "react";
import {
  PrefooterRhythmGraphic,
  RevealEyebrow,
  RollingButton,
} from "../components/BrandMark";
import {
  ABOUT_HERO,
  ABOUT_WHY_WE_EXIST,
  FOUNDING_STORY,
  INVESTORS,
  TEAM_MEMBERS,
} from "../data/aboutData";

const AboutHeroCircuitSvg: React.FC = () => (
  <svg
    width="1440"
    height="585"
    viewBox="0 0 1440 585"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    className="w-full h-[260px] sm:h-[380px] lg:h-[40.6vw]"
    aria-hidden="true"
  >
    {/* Left Mirror Curves */}
    <g stroke="#594CE9" strokeWidth="1.5">
      <path d="M0 4C0 4 273 4 388 4C503 4 549 68 549 134C549 200 549 465.5 549 485C549 504.5 565.5 516 580 516C594.5 516 721 516 721 516" />
      <path d="M0 50C0 50 355 50 470 50C585 50 631 114 631 180C631 246 631.5 465.5 631.5 485C631.5 504.5 648 516 662.5 516C677 516 720 516 720 516" />
      <path d="M0 96C0 96 443.692 96 558.612 96C673.532 96 719.5 159.935 719.5 225.867C719.5 291.8 720 565.52 720 585" />
    </g>

    {/* Right Mirror Curves */}
    <g stroke="#594CE9" strokeWidth="1.5">
      <path d="M1440 4C1440 4 1167 4 1052 4C937 4 891 68 891 134C891 200 891 465.5 891 485C891 504.5 874.5 516 860 516C845.5 516 719 516 719 516" />
      <path d="M1440 50C1440 50 1085 50 970 50C855 50 809 114 809 180C809 246 808.5 465.5 808.5 485C808.5 504.5 792 516 777.5 516C763 516 720 516 720 516" />
      <path d="M1440 95C1440 95 996 95 881 95C766 95 720.5 159.065 720.5 225.133C720.5 291.2 720 565.48 720 585" />
    </g>

    {/* Moving Signal Pulse Dots */}
    <circle cx="372" cy="4" r="4" fill="#594CE9" />
    <circle cx="1254" cy="4" r="4" fill="#594CE9" />
    <circle cx="1285" cy="4" r="4" fill="#594CE9" />
    <circle cx="891" cy="285" r="4" fill="#594CE9" />
    <circle cx="891" cy="435" r="4" fill="#594CE9" />
    <circle cx="720" cy="480" r="4" fill="#594CE9" />
    <circle cx="720" cy="502" r="4" fill="#594CE9" />
  </svg>
);

export const AboutPage: React.FC = () => {
  // Ordered to match exact live team top-4 / bottom-2 grouping
  const orderedMembers = [
    TEAM_MEMBERS[0], // Jasper
    TEAM_MEMBERS[2], // Jeremy
    TEAM_MEMBERS[1], // Yuchen
    TEAM_MEMBERS[3], // Peggy
    TEAM_MEMBERS[4], // Viktor
    TEAM_MEMBERS[5], // Yoofi
  ].filter(Boolean);

  const topTeamRow = orderedMembers.slice(0, 4);
  const bottomTeamRow = orderedMembers.slice(4);

  return (
    <main className="bg-white pb-16 overflow-x-clip">
      {/* HERO: Centered Title + 6-Line Circuit Funnel SVG */}
      <section className="pt-32 lg:pt-44 text-center">
        <div className="px-[var(--layout-margin)]">
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-normal leading-[0.98] tracking-[-0.03em] text-[#5C5C5C]">
            {ABOUT_HERO.eyebrow}
          </h1>
          <p className="mt-4 font-display text-[19px] sm:text-[24px] font-normal tracking-[-0.02em] text-[#5C5C5C]">
            {ABOUT_HERO.heading}
          </p>
        </div>

        <div className="mt-10 lg:mt-14 relative">
          <AboutHeroCircuitSvg />
        </div>
      </section>

      {/* WHY WE EXIST: Vertical stem + overlapping pill + 2 stacked #594CE9 rounded cards */}
      <section id="why" className="relative scroll-mt-16">
        <div className="relative flex flex-col items-center">
          <div className="w-[1.5px] h-14 bg-[#594CE9]" />
          <div className="-my-3.5 z-10">
            <RevealEyebrow forceActive>{ABOUT_WHY_WE_EXIST.eyebrow}</RevealEyebrow>
          </div>
          <div className="w-[1.5px] h-10 bg-[#594CE9]" />
        </div>

        <div className="relative space-y-3">
          {ABOUT_WHY_WE_EXIST.blocks.map((block, idx) => (
            <div key={block.title} className="relative flex justify-center px-[var(--layout-margin)]">
              {/* Signature horizontal side wing circuits */}
              {idx === 0 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-[1.5px] w-[calc(50%-370px)] bg-[#594CE9]"
                />
              )}
              {idx === 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-[1.5px] w-[calc(50%-370px)] bg-[#594CE9]"
                />
              )}

              <article className="relative z-10 w-full max-w-[740px] rounded-2xl border border-[#594CE9] bg-white px-7 py-10 sm:px-14 sm:py-14">
                <h2 className="font-display text-[22px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.03em] text-[#5C5C5C] text-center">
                  {block.title}
                </h2>
                <p className="mt-10 text-[15px] leading-[1.48] text-[#5C5C5C]">
                  {block.body}
                </p>
              </article>
            </div>
          ))}
        </div>

        {/* Connector down to Who we are */}
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-14 bg-[#594CE9]" />
          <div className="w-[1.5px] h-10 bg-[#EBEBEB]" />
          <div className="-my-3.5 z-10">
            <RevealEyebrow>Who we are</RevealEyebrow>
          </div>
          <div className="w-[1.5px] h-10 bg-[#EBEBEB]" />
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="px-[var(--layout-margin)] scroll-mt-16">
        {/* Centered Header Card */}
        <div className="mx-auto max-w-[740px] rounded-2xl border border-[#EBEBEB] bg-white px-6 py-8 sm:py-10 text-center">
          <h2 className="font-display text-[30px] sm:text-[38px] font-normal leading-[1.05] tracking-[-0.03em] text-[#5C5C5C]">
            Team
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#5C5C5C] flex items-center justify-center gap-1.5 flex-wrap">
            <span>
              We&apos;re researchers, builders and innovators building an inclusive AI ecosystem
            </span>
            <span className="text-[#594CE9]" aria-hidden="true">
              ✦
            </span>
          </p>
        </div>

        {/* Vertical stem + Top 4 Team Cards + Vertical stems + Bottom 2 Centered Cards */}
        <div className="flex justify-center">
          <div className="w-[1.5px] h-10 bg-[#594CE9]" />
        </div>

        {/* Top Row: 4 full-color portrait cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--layout-columns-gap)]">
          {topTeamRow.map((member) => (
            <article
              key={member.name}
              className="rounded-2xl border border-[#594CE9] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#EEF0F7]">
                  <img
                    src={member.portraitSrc}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 font-display text-[17px] font-normal tracking-[-0.02em] text-[#5C5C5C]">
                  {member.name}
                </h3>
                <p className="text-[14px] text-[#5C5C5C] mt-0.5">{member.role}</p>
                <p className="mt-3 text-[12px] leading-[1.45] text-[#5C5C5C]">
                  {member.bio}
                </p>
              </div>
              <div className="mt-6 pt-3 flex items-center gap-3 text-[12px] text-[#787880]">
                {member.linkedinHref && (
                  <a
                    href={member.linkedinHref}
                    onClick={(e) => {
                      if (member.linkedinHref === "#") e.preventDefault();
                    }}
                    className="hover:text-[#594CE9] transition-colors"
                  >
                    Linkedin
                  </a>
                )}
                {member.linkedinHref && member.twitterHref && (
                  <span className="h-3 w-px bg-[#D2D2DC]" />
                )}
                {member.twitterHref && (
                  <a
                    href={member.twitterHref}
                    onClick={(e) => {
                      if (member.twitterHref === "#") e.preventDefault();
                    }}
                    className="hover:text-[#594CE9] transition-colors"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Twin vertical circuit stems joining top grid to bottom 2 centered cards */}
        <div className="hidden lg:grid grid-cols-4 gap-[var(--layout-columns-gap)]">
          <div />
          <div className="flex justify-center">
            <div className="w-[1.5px] h-7 bg-[#594CE9]" />
          </div>
          <div className="flex justify-center">
            <div className="w-[1.5px] h-7 bg-[#594CE9]" />
          </div>
          <div />
        </div>

        {/* Bottom Row: 2 centered cards matching exact 4-col center span */}
        <div className="mt-4 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--layout-columns-gap)]">
          <div className="hidden lg:block" />
          {bottomTeamRow.map((member) => (
            <article
              key={member.name}
              className="rounded-2xl border border-[#594CE9] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#EEF0F7]">
                  <img
                    src={member.portraitSrc}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 font-display text-[17px] font-normal tracking-[-0.02em] text-[#5C5C5C]">
                  {member.name}
                </h3>
                <p className="text-[14px] text-[#5C5C5C] mt-0.5">{member.role}</p>
                <p className="mt-3 text-[12px] leading-[1.45] text-[#5C5C5C]">
                  {member.bio}
                </p>
              </div>
              <div className="mt-6 pt-3 flex items-center gap-3 text-[12px] text-[#787880]">
                {member.linkedinHref && (
                  <a
                    href={member.linkedinHref}
                    onClick={(e) => {
                      if (member.linkedinHref === "#") e.preventDefault();
                    }}
                    className="hover:text-[#594CE9] transition-colors"
                  >
                    Linkedin
                  </a>
                )}
                {member.twitterHref && (
                  <a
                    href={member.twitterHref}
                    onClick={(e) => {
                      if (member.twitterHref === "#") e.preventDefault();
                    }}
                    className="hover:text-[#594CE9] transition-colors"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </article>
          ))}
          <div className="hidden lg:block" />
        </div>
      </section>

      {/* FOUNDING STORY */}
      <section id="how" className="px-[var(--layout-margin)] scroll-mt-16">
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-16 bg-[#594CE9]" />
          <div className="-my-3.5 z-10">
            <RevealEyebrow>{FOUNDING_STORY.eyebrow}</RevealEyebrow>
          </div>
          <div className="w-[1.5px] h-8 bg-[#594CE9]" />
        </div>

        <div className="mx-auto max-w-[740px] rounded-2xl border border-[#594CE9] bg-white px-6 py-8 sm:py-10 text-center">
          <h2 className="font-display text-[30px] sm:text-[38px] font-normal leading-[1.05] tracking-[-0.03em] text-[#5C5C5C]">
            {FOUNDING_STORY.title}
          </h2>
        </div>

        <div className="flex justify-center">
          <div className="w-[1.5px] h-7 bg-[#594CE9]" />
        </div>

        <article className="mx-auto max-w-[740px] rounded-2xl border border-[#594CE9] bg-white px-7 py-10 sm:px-14 sm:py-14">
          <h3 className="font-display text-[22px] sm:text-[26px] font-normal leading-[1.18] tracking-[-0.03em] text-[#5C5C5C] text-center max-w-[380px] mx-auto">
            {FOUNDING_STORY.lead}
          </h3>

          <div className="mt-10 space-y-5 text-[15px] leading-[1.48] text-[#5C5C5C]">
            <p>{FOUNDING_STORY.paragraphs[0]}</p>
            <p>{FOUNDING_STORY.paragraphs[1]}</p>
            <p>{FOUNDING_STORY.paragraphs[2]}</p>
            <p>
              It wasn’t hard to find, it just wasn’t accessible. There are over
              two billion<sup>1</sup> personal computers in the world and most
              of them sit idle for more than 19 hours a day.<sup>2</sup>{" "}
              Additionally, a common situation has emerged where companies
              reserve machines from data centers for years, only to abandon
              strategies that leave their purchased resources unused. This
              prevalence has only been exacerbated by advancements in
              efficiency, like Ethereum’s shift to proof of stake, where the
              computing power equivalent of 10 million RTX 3090 GPUs was left
              without purpose nearly overnight.
            </p>
            <p>{FOUNDING_STORY.paragraphs[4]}</p>
          </div>

          <div className="mt-10 pt-4 text-[12px] leading-[1.45] text-[#787880] space-y-1">
            <p>
              <sup>1</sup> &quot;Computers Sold&quot;. Worldometer.
            </p>
            <p>
              <sup>2</sup> Desroches, Louis-Benoit, et al. &quot;Computer usage and
              national energy consumption:Results from a field-metering
              study&quot;. eScholarship.
            </p>
          </div>
        </article>
      </section>

      {/* WHO BACKS US: Investors Header Box + Full-Width Marquee Box */}
      <section id="investors" className="px-[var(--layout-margin)] scroll-mt-16">
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-20 bg-[#594CE9]" />
          <div className="-my-3.5 z-10">
            <RevealEyebrow>Who backs us</RevealEyebrow>
          </div>
          <div className="w-[1.5px] h-8 bg-[#594CE9]" />
        </div>

        <div className="mx-auto max-w-[740px] rounded-2xl border border-[#594CE9] bg-white px-6 py-9 sm:py-11 text-center">
          <h2 className="font-display text-[26px] sm:text-[36px] font-normal leading-[1.08] tracking-[-0.03em] text-[#5C5C5C] max-w-[540px] mx-auto">
            We proudly count leading investors among our biggest believers.
          </h2>
        </div>

        <div className="flex justify-center">
          <div className="w-[1.5px] h-7 bg-[#594CE9]" />
        </div>

        {/* Full-Width Investor Marquee Card (matches live-about-backers.png) */}
        <div className="w-full rounded-2xl border border-[#594CE9] bg-white py-10 sm:py-14 overflow-hidden">
          <div className="animate-marquee-slow items-center gap-16 sm:gap-24 px-8">
            {[...INVESTORS, ...INVESTORS].map((inv, i) => (
              <div
                key={`${inv.name}-${i}`}
                className="flex h-12 shrink-0 items-center justify-center px-2"
              >
                <img
                  src={inv.src}
                  alt={inv.name}
                  className="max-h-9 w-auto object-contain grayscale opacity-85 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK WITH US: Our Door is Open Card (matches live-about-investors.png) */}
      <section id="contact" className="px-[var(--layout-margin)] scroll-mt-16">
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-16 bg-gradient-to-b from-[#594CE9] to-[#EBEBEB]" />
          <div className="-my-3.5 z-10">
            <RevealEyebrow>Work with us</RevealEyebrow>
          </div>
          <div className="w-[1.5px] h-8 bg-[#EBEBEB]" />
        </div>

        <div className="rounded-2xl border border-[#594CE9] bg-white py-20 sm:py-28 px-6 text-center flex flex-col items-center">
          <PrefooterRhythmGraphic />
          <h2 className="mt-10 font-display text-[36px] sm:text-[48px] font-normal leading-[1.0] tracking-[-0.03em] text-[#5C5C5C]">
            Our Door is Open
          </h2>
          <p className="mt-3 text-[15px] text-[#5C5C5C]">
            Join us to bring open access to all.
          </p>
          <RollingButton
            label="See open positions"
            href="#"
            className="mt-7"
          />
        </div>
      </section>
    </main>
  );
};
