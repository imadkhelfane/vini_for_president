"use client";

import React, { useState } from "react";
import type { LocalizedTeamMember } from "@/data/i18n";
import { PresidentialSeal } from "@/components/CampaignMarks";
import { useLanguage } from "@/components/LanguageProvider";

interface TeamMemberCardProps {
  member: LocalizedTeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { t, dir } = useLanguage();

  const isPresident = member.tier === "president";

  if (isPresident) {
    return (
      <article className="group relative border-2 border-[#D6AD60] bg-[#101D35] text-[#F6F1E8] p-5 sm:p-8 lg:p-10 shadow-[6px_6px_0px_0px_#D6AD60] sm:shadow-[12px_12px_0px_0px_#D6AD60] transition-transform duration-500 hover:-translate-y-1">
        <span
          className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-[#D6AD60]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[#D6AD60]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#D6AD60]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[#D6AD60]"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 relative overflow-hidden border border-[#D6AD60]/45 bg-[#0B1527] aspect-[4/5]">
            {!imgError ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.imagePath}
                  alt={`${member.name} — ${member.position}`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D35]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center navy-grid">
                <PresidentialSeal variant="dark" className="h-24 w-24 mb-4" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6AD60]">
                  {t.teamPage.portraitPlaceholder}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#F6F1E8]/70">
                  <code className="text-[#D6AD60]">public{member.imagePath}</code>
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6AD60]/30 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#D6AD60]">
                  ★ {member.officeCode}
                </span>
                <span className="border border-[#D6AD60] bg-[#D6AD60] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#101D35]">
                  {t.teamPage.presidentBadge}
                </span>
              </div>

              <h3 className="mt-5 font-display text-4xl sm:text-5xl font-black tracking-tight text-[#FFFFFF]">
                {member.name}
              </h3>

              <p className="mt-2 font-mono text-xs uppercase tracking-[0.24em] text-[#D6AD60]">
                {member.position}
                {member.department ? ` • ${member.department}` : ""}
              </p>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F6F1E8]/85">
                {member.description}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D6AD60]/25">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D6AD60] transition-colors hover:text-[#FFFFFF]"
              >
                <span>
                  {expanded ? t.teamPage.hideMandate : t.teamPage.readMandate}
                </span>
                <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
              </button>

              {expanded && (
                <p className="mt-3 border-s-2 border-[#D6AD60] ps-4 text-sm leading-relaxed text-[#F6F1E8]/80">
                  {member.mandate}
                </p>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border border-[#101D35]/20 bg-[#FFFFFF] transition-all duration-300 hover:border-[#101D35] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#101D35]">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden border-b border-[#101D35]/15 bg-[#EAE2D3]">
        {!imgError ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={member.imagePath}
              alt={`${member.name} — ${member.position}`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D35]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F6F1E8] to-[#EAE2D3]">
            <div className="mb-3 flex h-16 w-16 items-center justify-center border border-[#101D35]/25 bg-[#FFFFFF]">
              <svg
                viewBox="0 0 48 48"
                className="h-9 w-9 text-[#101D35]/40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="24" cy="17" r="7" />
                <path d="M10 40c1.5-7 7-11 14-11s12.5 4 14 11" />
              </svg>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#101D35]/60">
              {t.teamPage.portraitPlaceholder}
            </p>
            <p className="mt-1 font-mono text-[9px] text-[#171717]/45 break-all px-2">
              public{member.imagePath}
            </p>
          </div>
        )}

        <span className="absolute top-3 start-3 border border-[#101D35]/20 bg-[#FFFFFF]/95 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#101D35]">
          {member.officeCode}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6AD60] bg-[#101D35] inline-block px-2.5 py-1">
            {member.position}
          </p>

          <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-[#101D35]">
            {member.name}
          </h3>

          {member.department && (
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/55">
              {member.department}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
            {member.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#101D35]/15">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#101D35] transition-colors hover:text-[#D6AD60]"
          >
            <span>
              {expanded
                ? t.teamPage.hideShortMandate
                : t.teamPage.viewMandate}
            </span>
            <span aria-hidden="true">
              {expanded ? "↑" : dir === "rtl" ? "←" : "→"}
            </span>
          </button>

          {expanded && (
            <p className="mt-3 border-s-2 border-[#D6AD60] ps-3 text-xs leading-relaxed text-[#171717]/75">
              {member.mandate}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
