import React from "react";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import { Reveal } from "@/components/Reveal";
import { StarMotif } from "@/components/CampaignMarks";

export function CampaignPromisesSection() {
  const { promises } = CAMPAIGN_CONFIG;

  return (
    <section
      id="the-plan"
      className="relative scroll-mt-20 bg-[#101D35] text-[#F6F1E8] py-16 sm:py-24 lg:py-28 navy-grid overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#D6AD60]/30 pb-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#D6AD60]">
                ★ {promises.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#FFFFFF] leading-[0.95]">
                {promises.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg leading-relaxed text-[#F6F1E8]/80">
                {promises.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Political Poster Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-px bg-[#D6AD60]/25 border border-[#D6AD60]/25">
          {promises.items.map((promise, index) => {
            // Asymmetric broadsheet layout: first 2 span 3 cols, next 3 span 2 cols on desktop
            const colSpan =
              index < 2 ? "md:col-span-3" : "md:col-span-2";

            return (
              <Reveal
                key={promise.code}
                delayMs={index * 75}
                className={`${colSpan} bg-[#101D35] p-6 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:bg-[#0B1527] group`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D6AD60]">
                      {promise.code}
                    </span>
                    <span className="border border-[#D6AD60]/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6AD60] transition-colors group-hover:bg-[#D6AD60] group-hover:text-[#101D35]">
                      {promise.stamp}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-[1.15] text-[#FFFFFF] group-hover:text-[#E5C787] transition-colors">
                    {promise.headline}
                  </h3>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D6AD60]/15">
                  <p className="text-sm sm:text-base leading-relaxed text-[#F6F1E8]/75">
                    {promise.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={200}>
          <div className="mt-12">
            <StarMotif variant="gold" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
