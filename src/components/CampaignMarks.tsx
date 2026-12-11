import React from "react";

interface SealProps {
  className?: string;
  variant?: "dark" | "light";
  spin?: boolean;
}

/**
 * Official CFM Club Logo / Presidential Campaign Seal.
 * Uses public/images/logoCFM.png.
 */
export function PresidentialSeal({
  className = "w-24 h-24",
  variant = "dark",
  spin = false,
}: SealProps) {
  const ringClass =
    variant === "dark"
      ? "border-2 border-[#D6AD60] bg-[#FFFFFF] shadow-[0_0_0_3px_rgba(214,173,96,0.2)]"
      : "border-2 border-[#D6AD60] bg-[#FFFFFF] shadow-[0_0_0_2px_rgba(16,29,53,0.12)]";

  return (
    <div
      className={`relative rounded-full p-0.5 overflow-hidden shrink-0 ${ringClass} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logoCFM.png"
        alt="CFM Club Official Logo"
        className={`h-full w-full rounded-full object-cover ${
          spin ? "animate-seal-spin" : ""
        }`}
      />
    </div>
  );
}

/**
 * Original typographic campaign wordmark.
 */
export function CampaignWordmark({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const primary = variant === "light" ? "text-[#F6F1E8]" : "text-[#101D35]";
  const accent = "text-[#D6AD60]";
  const rule = variant === "light" ? "bg-[#D6AD60]/50" : "bg-[#101D35]/25";

  return (
    <div className="inline-flex flex-col leading-none select-none">
      <div className="flex items-center gap-2">
        <span
          className={`font-display text-lg sm:text-xl font-bold tracking-[0.06em] ${primary}`}
        >
          VINI
        </span>
        <span className={`h-px w-4 ${rule}`} aria-hidden="true" />
        <span
          className={`font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase ${accent}`}
        >
          CFM CLUB
        </span>
      </div>
      <span
        className={`font-mono text-[9px] tracking-[0.28em] uppercase mt-0.5 ${
          variant === "light" ? "text-[#F6F1E8]/70" : "text-[#101D35]/70"
        }`}
      >
        FOR PRESIDENT
      </span>
    </div>
  );
}

/**
 * Subtle star-and-rule motif inspired by classic campaign broadsheets.
 */
export function StarMotif({
  variant = "gold",
  className = "",
}: {
  variant?: "gold" | "navy" | "cream";
  className?: string;
}) {
  const color =
    variant === "gold"
      ? "text-[#D6AD60]"
      : variant === "navy"
      ? "text-[#101D35]"
      : "text-[#F6F1E8]";
  const line =
    variant === "gold"
      ? "bg-[#D6AD60]/40"
      : variant === "navy"
      ? "bg-[#101D35]/20"
      : "bg-[#F6F1E8]/30";

  return (
    <div
      className={`flex items-center gap-3 ${color} ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${line}`} />
      <span className="text-[10px] tracking-[0.35em] leading-none">
        ★ ★ ★
      </span>
      <span className={`h-px flex-1 ${line}`} />
    </div>
  );
}

/**
 * Custom editorial section divider with double rules and center emblem.
 */
export function SectionDivider({
  theme = "cream",
}: {
  theme?: "cream" | "navy";
}) {
  const borderColor =
    theme === "cream" ? "border-[#101D35]/20" : "border-[#D6AD60]/30";
  const emblemColor =
    theme === "cream" ? "text-[#101D35]" : "text-[#D6AD60]";

  return (
    <div
      className="flex items-center gap-4 py-2 select-none"
      aria-hidden="true"
    >
      <div className={`flex-1 border-t border-b h-1.5 ${borderColor}`} />
      <span
        className={`font-mono text-[10px] tracking-[0.3em] uppercase shrink-0 ${emblemColor}`}
      >
        ★ CFM ★
      </span>
      <div className={`flex-1 border-t border-b h-1.5 ${borderColor}`} />
    </div>
  );
}
