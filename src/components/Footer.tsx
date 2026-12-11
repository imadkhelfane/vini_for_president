"use client";

import React from "react";
import Link from "next/link";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import {
  CampaignWordmark,
  PresidentialSeal,
  StarMotif,
} from "@/components/CampaignMarks";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { candidate } = CAMPAIGN_CONFIG;
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.campaign, href: "/#hero" },
    { label: t.nav.meetVini, href: "/#meet-the-president" },
    { label: t.nav.thePlan, href: "/#the-plan" },
    { label: t.nav.meetTeam, href: "/team" },
    { label: t.nav.ideasBox, href: "/#ideas-box" },
  ];

  return (
    <footer className="bg-[#101D35] text-[#F6F1E8] border-t border-[#D6AD60]/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#D6AD60]">
              ★ {candidate.organization} • {t.profile.term}
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#FFFFFF] leading-[1.06]">
              {t.footer.headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#F6F1E8]/80 max-w-2xl">
              {t.footer.subtext}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <div className="inline-flex items-center gap-5 border border-[#D6AD60]/35 bg-[#0B1527] p-5">
              <PresidentialSeal variant="dark" className="h-16 w-16 shrink-0" />
              <div>
                <CampaignWordmark variant="light" />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F6F1E8]/60">
                  {t.footer.executiveOffice}
                </p>
              </div>
            </div>
            <LanguageSwitcher />
          </div>
        </div>

        <StarMotif variant="gold" className="my-10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#F6F1E8]/75 transition-colors hover:text-[#D6AD60]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="border border-[#D6AD60]/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6AD60]">
            {t.footer.paidForBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
