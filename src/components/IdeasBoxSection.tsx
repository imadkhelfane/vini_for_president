"use client";

import React, { useState } from "react";
import { CAMPAIGN_CONFIG, IDEA_CATEGORIES, type IdeaCategory } from "@/data/campaign";
import { validateIdeaSubmission } from "@/lib/validation";
import { Reveal } from "@/components/Reveal";
import { PresidentialSeal, StarMotif } from "@/components/CampaignMarks";

interface FormState {
  title: string;
  description: string;
  category: IdeaCategory;
  name: string;
  email: string;
  website: string; // Honeypot
}

const INITIAL_FORM: FormState = {
  title: "",
  description: "",
  category: "Events",
  name: "",
  email: "",
  website: "",
};

export function IdeasBoxSection() {
  const { ideasBox } = CAMPAIGN_CONFIG;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const check = validateIdeaSubmission(form);
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/ideas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        submissionId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error ||
            "Something went wrong while delivering your idea. Please try again."
        );
        return;
      }

      setSubmittedId(data.submissionId ?? "CFM-RECEIVED");
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        "Network error while contacting the Presidential Office. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="ideas-box"
      className="relative scroll-mt-20 bg-[#F6F1E8] text-[#171717] py-16 sm:py-24 lg:py-28 paper-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro & Seal */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#101D35]/70">
              ★ {ideasBox.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#101D35] leading-[0.98]">
              {ideasBox.title}
            </h2>

            <StarMotif variant="navy" className="my-7 max-w-xs" />

            <p className="text-base sm:text-lg leading-relaxed text-[#171717]/85">
              {ideasBox.supportingText}
            </p>

            <div className="mt-8 border border-[#101D35]/20 bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-4">
                <PresidentialSeal
                  variant="light"
                  className="h-16 w-16 shrink-0"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#101D35] font-semibold">
                    DIRECT TO EXECUTIVE DESK
                  </p>
                  <p className="mt-1 text-sm text-[#171717]/75 leading-relaxed">
                    Every submission is logged directly into the official CFM
                    Club ledger for review by Vini and the cabinet.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Official Suggestion Form or Success Dispatch */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="border-2 border-[#101D35] bg-[#FFFFFF] p-5 sm:p-10 shadow-[6px_6px_0px_0px_#101D35] sm:shadow-[10px_10px_0px_0px_#101D35]">
              {submittedId ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-8 text-center flex flex-col items-center"
                >
                  <div className="animate-stamp-in mb-6 inline-flex items-center gap-2 border-2 border-[#101D35] bg-[#D6AD60] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#101D35]">
                    <span>★</span>
                    <span>RECEIVED &amp; STAMPED</span>
                    <span>★</span>
                  </div>

                  <PresidentialSeal
                    variant="light"
                    className="h-24 w-24 mb-6"
                  />

                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#101D35] max-w-lg">
                    {ideasBox.successMessage}
                  </h3>

                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[#171717]/70">
                    DISPATCH REFERENCE:{" "}
                    <span className="font-semibold text-[#101D35]">
                      {submittedId}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-8 inline-flex items-center justify-center border border-[#101D35] bg-[#101D35] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E8] transition-colors hover:bg-[#D6AD60] hover:text-[#101D35] hover:border-[#D6AD60]"
                  >
                    SUBMIT ANOTHER IDEA →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#101D35]/15 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#101D35] font-semibold">
                      FORM CFM-2026 // IDEA DISPATCH
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/55">
                      * REQUIRED
                    </span>
                  </div>

                  {/* Honeypot field for spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="idea-website">Website</label>
                    <input
                      id="idea-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900"
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-red-800 mb-1">
                        OFFICE NOTICE
                      </p>
                      <p>{serverError}</p>
                    </div>
                  )}

                  {/* Idea Title */}
                  <div>
                    <label
                      htmlFor="idea-title"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] mb-2"
                    >
                      Idea Title *
                    </label>
                    <input
                      id="idea-title"
                      name="title"
                      type="text"
                      required
                      maxLength={120}
                      value={form.title}
                      onChange={handleChange}
                      placeholder="e.g., 24-Hour Campus Buildathon & Espresso Bar"
                      aria-invalid={Boolean(fieldErrors.title)}
                      aria-describedby={
                        fieldErrors.title ? "idea-title-error" : undefined
                      }
                      className="w-full border border-[#101D35]/30 bg-[#F6F1E8]/40 px-4 py-3 text-base text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#101D35] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {fieldErrors.title && (
                      <p
                        id="idea-title-error"
                        className="mt-1.5 font-mono text-[11px] text-red-700"
                      >
                        {fieldErrors.title}
                      </p>
                    )}
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="idea-category"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] mb-2"
                    >
                      Category *
                    </label>
                    <select
                      id="idea-category"
                      name="category"
                      required
                      value={form.category}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.category)}
                      className="w-full border border-[#101D35]/30 bg-[#F6F1E8]/40 px-4 py-3 text-base text-[#171717] transition-colors focus:border-[#101D35] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {IDEA_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.category && (
                      <p className="mt-1.5 font-mono text-[11px] text-red-700">
                        {fieldErrors.category}
                      </p>
                    )}
                  </div>

                  {/* Idea Description */}
                  <div>
                    <label
                      htmlFor="idea-description"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] mb-2"
                    >
                      Idea Description *
                    </label>
                    <textarea
                      id="idea-description"
                      name="description"
                      required
                      rows={4}
                      maxLength={2000}
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Explain what CFM should do, who it helps, and why Vini should sign it into law..."
                      aria-invalid={Boolean(fieldErrors.description)}
                      aria-describedby={
                        fieldErrors.description
                          ? "idea-description-error"
                          : undefined
                      }
                      className="w-full border border-[#101D35]/30 bg-[#F6F1E8]/40 px-4 py-3 text-base text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#101D35] focus:bg-[#FFFFFF] focus:outline-none resize-y"
                    />
                    {fieldErrors.description && (
                      <p
                        id="idea-description-error"
                        className="mt-1.5 font-mono text-[11px] text-red-700"
                      >
                        {fieldErrors.description}
                      </p>
                    )}
                  </div>

                  {/* Optional Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="idea-name"
                        className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] mb-2"
                      >
                        Your Name{" "}
                        <span className="font-normal text-[#171717]/50">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="idea-name"
                        name="name"
                        type="text"
                        maxLength={80}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Citizen of CFM"
                        aria-invalid={Boolean(fieldErrors.name)}
                        className="w-full border border-[#101D35]/30 bg-[#F6F1E8]/40 px-4 py-3 text-base text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#101D35] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 font-mono text-[11px] text-red-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="idea-email"
                        className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#101D35] mb-2"
                      >
                        Email{" "}
                        <span className="font-normal text-[#171717]/50">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="idea-email"
                        name="email"
                        type="email"
                        maxLength={120}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@university.edu"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="w-full border border-[#101D35]/30 bg-[#F6F1E8]/40 px-4 py-3 text-base text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#101D35] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 font-mono text-[11px] text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full border border-[#101D35] bg-[#101D35] px-8 py-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#F6F1E8] transition-all duration-300 hover:bg-[#D6AD60] hover:text-[#101D35] hover:border-[#D6AD60] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
                    >
                      {isSubmitting
                        ? "TRANSMITTING TO PRESIDENTIAL OFFICE..."
                        : ideasBox.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
