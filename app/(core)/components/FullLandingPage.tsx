"use client";
import React from "react";
import { Hero } from "./Hero.jsx";
import Comets from "./Comets.jsx";
import HeroBackground from "./HeroBackground";
import ScrollDown from "./ScrollDown";
import HowItWorks from "./HowItWorks.jsx";
import FeaturedSimulations from "./FeaturedSimulations.jsx";
import useTranslation from "../hooks/useTranslation.ts";

// The orbiting-particles canvas behind the hero, switched off while the live
// preview (HeroPreview) is the hero's visual. Flip to bring it back.
const SHOW_HERO_BACKGROUND = false;

export default function FullLandingPage() {
  const { t, meta } = useTranslation();
  const isCompleted = meta?.completed || false;

  return (
    <div className={isCompleted ? "notranslate" : ""}>
      <section className="ph-hero" aria-label={t("Introduction")}>
        <Comets
          count={6}
          speed={1}
          direction="down-right"
          color="#AEE3FF"
          opacity={0.25}
          zIndex={1}
        />
        {SHOW_HERO_BACKGROUND ? <HeroBackground /> : null}
        <Hero />
        <ScrollDown />
      </section>

      <HowItWorks />
      <FeaturedSimulations />
    </div>
  );
}
