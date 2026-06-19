"use client";

import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import TodaysMatches from "@/components/sections/TodaysMatches";
import LiveMatchCenter from "@/components/sections/LiveMatchCenter";
import FifaWorldCup from "@/components/sections/FifaWorldCup";
import LeagueTables from "@/components/sections/LeagueTables";
import PlayerInsights from "@/components/sections/PlayerInsights";
import AIEngineExplainer from "@/components/sections/AIEngineExplainer";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background transition-colors duration-300">
      <HeroSection />
      <TodaysMatches />
      <LiveMatchCenter />
      <FifaWorldCup />
      <LeagueTables />
      <PlayerInsights />
      <AIEngineExplainer />
      <Testimonials />
      <Pricing />
    </div>
  );
}
