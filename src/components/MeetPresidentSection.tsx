"use client";

import React from "react";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import { Reveal } from "@/components/Reveal";
import { SectionDivider } from "@/components/CampaignMarks";
import { ViniPortrait } from "@/components/ViniPortrait";
import { useLanguage } from "@/components/LanguageProvider";

export function MeetPresidentSection() {
  const { t, locale } = useLanguage();
  const { candidate } = CAMPAIGN_CONFIG;
  const { profile, agenda } = t;

  return (
    <section
      id="meet-the-president"
      className="relative scroll-mt-20 bg-[#F6F1E8] text-[#171717] py-16 sm:py-24 lg:py-28 paper-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-12 flex flex-col gap-4 border-b border-[#101D35]/20 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#101D35]/70">
                {profile.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#101D35] leading-[1.06]">
                {profile.title}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#101D35]/70">
              {profile.term}
            </p>
          </div>
        </Reveal>

        {/* Editorial Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Portrait & Official Dossier Card */}
          <Reveal className="lg:col-span-5">
            <div className="border border-[#101D35]/20 bg-[#FFFFFF] p-4 sm:p-5">
              <ViniPortrait
                variant="profile"
                className="aspect-[4/5] w-full"
              />
              <dl className="mt-5 divide-y divide-[#101D35]/15 border-t border-[#101D35]/15">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 shrink-0">
                    {profile.nameLabel}
                  </dt>
                  <dd className="font-display text-base font-bold text-[#101D35] text-end">
                    {locale === "ar" ? "فيني" : candidate.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 shrink-0">
                    {profile.positionLabel}
                  </dt>
                  <dd className="font-sans text-sm font-semibold text-[#101D35] text-end">
                    {profile.positionValue}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 shrink-0">
                    {profile.orgLabel}
                  </dt>
                  <dd className="font-sans text-sm font-semibold text-[#101D35] text-end">
                    {profile.orgValue}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right: Editorial Biography & Presidential Agenda */}
          <div className="lg:col-span-7 flex flex-col">
            <Reveal delayMs={100}>
              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#171717]/85">
                {profile.biography.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 && locale !== "ar"
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#101D35]"
                        : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="my-12">
              <SectionDivider theme="cream" />
            </div>

            {/* Manifesto: THE PRESIDENTIAL AGENDA */}
            <Reveal delayMs={150}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#D6AD60] bg-[#101D35] inline-block px-3 py-1">
                  {agenda.eyebrow}
                </p>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101D35]">
                  {agenda.title}
                </h3>

                <ol className="mt-8 border-t border-[#101D35]/25">
                  {agenda.items.map((item) => (
                    <li
                      key={item.number}
                      className="group border-b border-[#101D35]/20 py-5 transition-colors duration-300 hover:bg-[#FFFFFF]/70 px-2 sm:px-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                        <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#D6AD60] shrink-0">
                          {item.number} —
                        </span>
                        <div className="flex-1">
                          <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#101D35] transition-transform duration-300 group-hover:translate-x-1">
                            {item.statement}
                          </p>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/55">
                            {item.footnote}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
