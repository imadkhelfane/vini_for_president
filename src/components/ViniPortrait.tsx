"use client";

import React, { useState } from "react";
import { CAMPAIGN_CONFIG } from "@/data/campaign";
import { PresidentialSeal } from "@/components/CampaignMarks";

interface ViniPortraitProps {
  variant?: "hero" | "profile";
  className?: string;
}

/**
 * Displays Vini's real campaign photograph from public/images/vini-portrait.jpg.
 * If no image file is present yet, renders an editorial placeholder without
 * inventing a face or substituting an AI-generated person.
 */
export function ViniPortrait({
  variant = "hero",
  className = "",
}: ViniPortraitProps) {
  const [hasError, setHasError] = useState(false);
  const { portraitPath, portraitAlt, name, position, organization } =
    CAMPAIGN_CONFIG.candidate;

  return (
    <div
      className={`relative group overflow-hidden bg-[#0B1527] editorial-frame ${className}`}
    >
      {/* Subtle gold corner brackets */}
      <span
        className="pointer-events-none absolute top-3 left-3 z-20 h-5 w-5 border-t border-l border-[#D6AD60]/70 transition-all duration-500 group-hover:top-2.5 group-hover:left-2.5"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-3 right-3 z-20 h-5 w-5 border-t border-r border-[#D6AD60]/70 transition-all duration-500 group-hover:top-2.5 group-hover:right-2.5"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 border-b border-l border-[#D6AD60]/70 transition-all duration-500 group-hover:bottom-2.5 group-hover:left-2.5"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 right-3 z-20 h-5 w-5 border-b border-r border-[#D6AD60]/70 transition-all duration-500 group-hover:bottom-2.5 group-hover:right-2.5"
        aria-hidden="true"
      />

      {!hasError ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitPath}
            alt={portraitAlt}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
          {/* Dramatic but tasteful bottom vignette */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D35]/80 via-transparent to-[#101D35]/15"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="relative flex h-full min-h-[320px] sm:min-h-[380px] w-full flex-col items-center justify-between p-5 sm:p-8 text-center navy-grid">
          <div className="flex w-full items-center justify-between border-b border-[#D6AD60]/25 pb-3">
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#D6AD60]">
              OFFICIAL PORTRAIT
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F1E8]/60">
              4:5 ARCHIVAL
            </span>
          </div>

          <div className="my-auto flex flex-col items-center py-8">
            <PresidentialSeal
              variant="dark"
              className="h-28 w-28 mb-6 opacity-90"
            />
            <p className="font-display text-2xl font-semibold tracking-wide text-[#F6F1E8]">
              {name}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.2em] uppercase text-[#D6AD60]">
              {position} • {organization}
            </p>
            <div className="mt-6 max-w-xs border border-[#D6AD60]/30 bg-[#101D35]/90 px-4 py-3">
              <p className="font-mono text-[11px] leading-relaxed text-[#F6F1E8]/80">
                Portrait placeholder ready. Add Vini&apos;s real photograph at{" "}
                <code className="text-[#D6AD60]">
                  public{portraitPath}
                </code>{" "}
                to display it here.
              </p>
            </div>
          </div>

          <div className="flex w-full items-center justify-between border-t border-[#D6AD60]/25 pt-3">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F1E8]/60">
              CFM CAMPAIGN OFFICE
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D6AD60]">
              ★ 2026 ★
            </span>
          </div>
        </div>
      )}

      {/* Editorial caption bar */}
      {!hasError && (
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-5 pt-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#D6AD60]">
              {variant === "hero" ? "THE CANDIDATE" : "OFFICIAL ARCHIVE"}
            </p>
            <p className="font-display text-xl font-bold text-[#FFFFFF] leading-tight">
              {name}
            </p>
          </div>
          <span className="border border-[#D6AD60]/50 bg-[#101D35]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#D6AD60]">
            CFM PRESIDENT
          </span>
        </div>
      )}
    </div>
  );
}
