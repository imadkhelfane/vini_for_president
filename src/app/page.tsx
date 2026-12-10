import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MeetPresidentSection } from "@/components/MeetPresidentSection";
import { CampaignPromisesSection } from "@/components/CampaignPromisesSection";
import { IdeasBoxSection } from "@/components/IdeasBoxSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MeetPresidentSection />
        <CampaignPromisesSection />
        <IdeasBoxSection />
      </main>
      <Footer />
    </div>
  );
}
