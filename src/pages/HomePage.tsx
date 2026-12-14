import React from "react";
import { EndCta } from "../components/EndCta";
import { HeroAndStickyGpu } from "../components/HeroAndStickyGpu";
import { LatestUpdates } from "../components/LatestUpdates";
import { Services } from "../components/Services";
import { Testimonials } from "../components/Testimonials";
import { WhyHyperbolic } from "../components/WhyHyperbolic";

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroAndStickyGpu />
      <Testimonials />
      <Services />
      <WhyHyperbolic />
      <LatestUpdates />
      <EndCta />
    </main>
  );
};
