import React from "react";

interface SealProps {
  className?: string;
  variant?: "dark" | "light";
  spin?: boolean;
}

/**
 * Original Presidential Campaign Seal SVG for Vini / CFM Club.
 */
export function PresidentialSeal({
  className = "w-24 h-24",
  variant = "dark",
  spin = false,
}: SealProps) {
  const strokeColor = variant === "dark" ? "#D6AD60" : "#101D35";
  const textColor = variant === "dark" ? "#D6AD60" : "#101D35";
  const innerBg = variant === "dark" ? "#101D35" : "#F6F1E8";

  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-label="Vini for President Official Campaign Seal"
      role="img"
    >
      <defs>
        <path
          id={`seal-top-${variant}`}
          d="M 28,80 A 52,52 0 1,1 132,80"
        />
        <path
          id={`seal-bottom-${variant}`}
          d="M 132,80 A 52,52 0 1,1 28,80"
        />
      </defs>

      {/* Outer rings */}
      <circle
        cx="80"
        cy="80"
        r="76"
        fill={innerBg}
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <circle
        cx="80"
        cy="80"
        r="70"
        fill="none"
        stroke={strokeColor}
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />
      <circle
        cx="80"
        cy="80"
        r="40"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1"
      />

      {/* Rotating circular typography */}
      <g className={spin ? "animate-seal-spin origin-center" : undefined}>
        <text
          fill={textColor}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.6"
          className="font-mono uppercase"
        >
          <textPath
            href={`#seal-top-${variant}`}
            startOffset="50%"
            textAnchor="middle"
          >
            VINI FOR PRESIDENT
          </textPath>
        </text>
        <text
          fill={textColor}
          fontSize="8.5"
          fontWeight="500"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath
            href={`#seal-bottom-${variant}`}
            startOffset="50%"
            textAnchor="middle"
          >
            • CFM CLUB • ONE VISION •
          </textPath>
        </text>
      </g>

      {/* Center Crest: Three Stars + Monogram */}
      <g fill={strokeColor}>
        <polygon points="80,48 82.2,54.4 89,54.4 83.5,58.3 85.6,64.7 80,60.8 74.4,64.7 76.5,58.3 71,54.4 77.8,54.4" />
        <polygon
          points="62,60 63.3,63.8 67.3,63.8 64.1,66.1 65.3,69.9 62,67.6 58.7,69.9 59.9,66.1 56.7,63.8 60.7,63.8"
          opacity="0.85"
        />
        <polygon
          points="98,60 99.3,63.8 103.3,63.8 100.1,66.1 101.3,69.9 98,67.6 94.7,69.9 95.9,66.1 92.7,63.8 96.7,63.8"
          opacity="0.85"
        />
      </g>

      <text
        x="80"
        y="91"
        textAnchor="middle"
        fill={textColor}
        fontSize="20"
        fontWeight="700"
        letterSpacing="1.5"
        className="font-display"
      >
        V
      </text>
      <line
        x1="64"
        y1="97"
        x2="96"
        y2="97"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <text
        x="80"
        y="108"
        textAnchor="middle"
        fill={textColor}
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="2"
        className="font-mono"
      >
        CFM
      </text>
    </svg>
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
