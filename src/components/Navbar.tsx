"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CampaignWordmark, PresidentialSeal } from "@/components/CampaignMarks";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.campaign, href: "/#hero" },
    { label: t.nav.meetVini, href: "/#meet-the-president" },
    { label: t.nav.thePlan, href: "/#the-plan" },
    { label: t.nav.meetTeam, href: "/team" },
    { label: t.nav.ideasBox, href: "/#ideas-box" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#101D35]/95 backdrop-blur-md border-b border-[#D6AD60]/30 py-3 shadow-lg"
          : "bg-[#101D35]/80 backdrop-blur-sm border-b border-[#D6AD60]/15 py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <Link
          href="/#hero"
          className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60] shrink-0"
          aria-label="Vini for President — Return to top"
        >
          <PresidentialSeal
            variant="dark"
            className="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-500 group-hover:rotate-12"
          />
          <CampaignWordmark variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = item.href === "/team" && pathname === "/team";
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-[#D6AD60] after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-[#D6AD60] after:transition-all after:duration-300 whitespace-nowrap ${
                  isActive
                    ? "text-[#D6AD60] after:w-full"
                    : "text-[#F6F1E8]/85 after:w-0 hover:after:w-full"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <LanguageSwitcher />

          <Link
            href="/#ideas-box"
            className="border border-[#D6AD60] bg-[#D6AD60] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#101D35] transition-all duration-300 hover:bg-transparent hover:text-[#D6AD60] whitespace-nowrap"
          >
            {t.nav.submitIdea}
          </Link>
        </nav>

        {/* Mobile controls: Language switcher + Menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-campaign-menu"
            aria-label={menuOpen ? t.nav.close : t.nav.menu}
            className="inline-flex items-center gap-2 border border-[#D6AD60]/50 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F6F1E8] transition-colors hover:border-[#D6AD60] hover:text-[#D6AD60]"
          >
            <span className="hidden sm:inline">
              {menuOpen ? t.nav.close : t.nav.menu}
            </span>
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[2.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <div
        id="mobile-campaign-menu"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[30rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D6AD60]/20 bg-[#101D35] px-5 py-6 flex flex-col gap-4"
        >
          {navItems.map((item) => {
            const isActive = item.href === "/team" && pathname === "/team";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`border-b border-[#D6AD60]/15 pb-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:text-[#D6AD60] ${
                  isActive ? "text-[#D6AD60]" : "text-[#F6F1E8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#ideas-box"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center border border-[#D6AD60] bg-[#D6AD60] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35]"
          >
            {t.nav.submitIdeasLong}
          </Link>
        </nav>
      </div>
    </header>
  );
}
