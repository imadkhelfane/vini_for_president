import React from "react";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import { PresidentialSeal, StarMotif } from "@/components/CampaignMarks";
import { ViniPortrait } from "@/components/ViniPortrait";

export function HeroSection() {
  const { hero } = CAMPAIGN_CONFIG;

  return (
    <section
      id="hero"
      className="relative scroll-mt-20 min-h-[100svh] bg-[#101D35] text-[#F6F1E8] pt-24 pb-12 sm:pt-28 sm:pb-16 flex flex-col justify-between overflow-x-clip navy-grid"
    >
      {/* Subtle cream editorial side-band on xl screens only where it frames the portrait cleanly */}
      <div
        className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-[25%] bg-[#F6F1E8]"
        aria-hidden="true"
      />

      {/* Top campaign ticker line */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-y border-[#D6AD60]/30 py-3">
          <p className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[#D6AD60]">
            ★ {hero.eyebrow}
          </p>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#F6F1E8]/80 xl:text-[#101D35] xl:font-semibold">
            CFM CLUB • EXECUTIVE CAMPAIGN
          </p>
        </div>
      </div>

      {/* Main Hero Editorial Composition */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Oversized Campaign Typography */}
          <div className="lg:col-span-7 flex flex-col items-start min-w-0">
            <div className="mb-6 flex items-center gap-3.5 sm:gap-4 max-w-full">
              <PresidentialSeal
                variant="dark"
                spin
                className="h-14 w-14 sm:h-20 sm:w-20 shrink-0"
              />
              <div className="border-l border-[#D6AD60]/40 pl-3.5 sm:pl-4 min-w-0">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#D6AD60]">
                  OFFICIAL CAMPAIGN PLATFORM
                </p>
                <p className="font-display italic text-base sm:text-xl text-[#F6F1E8] mt-0.5 leading-snug">
                  &ldquo;{hero.slogan}&rdquo;
                </p>
              </div>
            </div>

            <h1 className="w-full font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.65rem,11.5vw,8rem)]">
              <span className="block text-[#F6F1E8]">{hero.headlineTop}</span>
              <span className="block text-[#D6AD60] mt-1">
                {hero.headlineBottom}
              </span>
            </h1>

            <StarMotif variant="gold" className="w-full max-w-md my-6 sm:my-7" />

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F6F1E8]/85">
              A high-conviction, low-nonsense campaign for a louder, sharper,
              and dramatically less boring CFM Club. Bring your boldest ideas
              — the Presidential Office is officially open.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#meet-the-president"
                className="inline-flex items-center justify-center border border-[#D6AD60] bg-[#D6AD60] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] transition-all duration-300 hover:bg-[#E5C787] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E8]"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#ideas-box"
                className="inline-flex items-center justify-center border border-[#F6F1E8]/45 bg-transparent px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E8] transition-all duration-300 hover:border-[#D6AD60] hover:text-[#D6AD60] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
              >
                {hero.secondaryCta} →
              </a>
            </div>
          </div>

          {/* Right Column: Framed Portrait Focal Point */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[430px]">
              {/* Poster-inspired offset frame behind portrait */}
              <div
                className="hidden sm:block absolute -top-4 -right-4 h-full w-full border border-[#D6AD60]/50 pointer-events-none"
                aria-hidden="true"
              />
              <ViniPortrait
                variant="hero"
                className="aspect-[4/4.6] sm:aspect-[4/5] w-full"
              />
              <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#F6F1E8]/75 xl:text-[#101D35]/85 xl:font-semibold">
                <span>ARCHIVE // VINI-01</span>
                <span>CFM CLUB PRESIDENCY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-4">
        <a
          href="#meet-the-president"
          className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#D6AD60] transition-opacity hover:opacity-80"
        >
          <span className="animate-scroll-cue inline-block">↓</span>
          <span>Scroll to inspect the platform</span>
        </a>
      </div>
    </section>
  );
}
