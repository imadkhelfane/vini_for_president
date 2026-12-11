"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import {
  PresidentialSeal,
  SectionDivider,
  StarMotif,
} from "@/components/CampaignMarks";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { useLanguage } from "@/components/LanguageProvider";

export default function MeetTheTeamPage() {
  const { t } = useLanguage();
  const { teamPage } = t;

  const president = teamPage.members.find((m) => m.tier === "president");
  const executives = teamPage.members.filter((m) => m.tier === "executive");

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#171717]">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Page Hero */}
        <section className="relative bg-[#101D35] text-[#F6F1E8] pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden navy-grid">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-[#D6AD60]/30 pb-12">
              <div className="max-w-3xl">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#D6AD60]">
                  ★ {teamPage.eyebrow}
                </p>
                <h1 className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#FFFFFF] leading-[0.98]">
                  {teamPage.title}
                </h1>
                <p className="mt-6 text-base sm:text-xl leading-relaxed text-[#F6F1E8]/85 max-w-2xl">
                  {teamPage.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <PresidentialSeal
                  variant="dark"
                  spin
                  className="h-20 w-20 sm:h-24 sm:w-24"
                />
                <div className="border-s border-[#D6AD60]/40 ps-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D6AD60]">
                    {teamPage.rosterLabel}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#FFFFFF]">
                    {teamPage.rosterCount}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F6F1E8]/70">
              <span>{teamPage.charter}</span>
              <Link
                href="/#ideas-box"
                className="text-[#D6AD60] transition-colors hover:text-[#FFFFFF]"
              >
                {teamPage.submitIdeaLink}
              </Link>
            </div>
          </div>
        </section>

        {/* Organizational Hierarchy Section */}
        <section className="py-20 sm:py-28 paper-grain">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            {/* Row 1: President (Vini) */}
            {president && (
              <Reveal>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#101D35]/70">
                    {teamPage.tier1Label}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#101D35]/60">
                    {teamPage.tier1Count}
                  </span>
                </div>
                <div className="mx-auto max-w-4xl">
                  <TeamMemberCard member={president} />
                </div>
              </Reveal>
            )}

            <div className="my-14 sm:my-16">
              <SectionDivider theme="cream" />
            </div>

            {/* Row 2: Vice President & Secretary General */}
            <Reveal delayMs={80}>
              <div className="mb-8 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#D6AD60] bg-[#101D35] inline-block px-3 py-1">
                  {teamPage.tier2Badge}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#101D35]">
                  {teamPage.tier2Title}
                </h2>
              </div>

              <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-8">
                {executives.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            </Reveal>

            {/* Bottom Callout */}
            <Reveal delayMs={140}>
              <div className="mt-20 border-2 border-[#101D35] bg-[#FFFFFF] p-8 sm:p-10">
                <StarMotif variant="navy" className="mb-6" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#101D35]/70">
                      {teamPage.openDoorLabel}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#101D35]">
                      {teamPage.openDoorTitle}
                    </h3>
                  </div>
                  <Link
                    href="/#ideas-box"
                    className="inline-flex items-center justify-center border border-[#101D35] bg-[#101D35] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E8] transition-colors hover:bg-[#D6AD60] hover:text-[#101D35] hover:border-[#D6AD60] shrink-0"
                  >
                    {teamPage.openDoorCta}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
