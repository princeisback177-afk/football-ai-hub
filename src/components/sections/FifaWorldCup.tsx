"use client";

import React from "react";
import { mockWorldCupMatches } from "@/data/mockWorldCup";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";
import { Globe, ShieldCheck, Target } from "lucide-react";

export default function FifaWorldCup() {
  return (
    <section className="py-20 relative overflow-hidden border-b border-border">
      {/* Decorative World Cup background styling */}
      <div className="absolute inset-0 bg-[#0F172A]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#8a1538]/20 via-[#0F172A] to-[#F59E0B]/10" />
      <div className="absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-[#8a1538]/10 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="mb-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center justify-center sm:justify-start gap-3">
              <Globe className="h-8 w-8 text-[#F59E0B]" />
              FIFA World Cup 2026
            </h2>
            <p className="text-base text-gray-300 mt-2">
              Exclusive early AI simulations for the biggest tournament on earth.
            </p>
          </div>
          <div className="rounded-full border border-[#F59E0B]/30 bg-[#8a1538]/20 px-4 py-1.5 text-sm font-bold text-[#F59E0B] shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            Early Access Projections
          </div>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockWorldCupMatches.map((match) => (
            <StaggerItem key={match.id}>
              <HoverScale className="glass h-full rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:border-[#F59E0B]/50 relative overflow-hidden bg-black/40 border-white/10">
                <div className="absolute top-0 right-0 bg-[#8a1538] px-3 py-1 text-xs font-bold text-white rounded-bl-xl shadow-md">
                  {match.date}
                </div>
                
                <div className="flex items-center space-x-2 text-xs font-semibold text-gray-400 mb-4">
                  <span>{match.leagueFlag}</span>
                  <span>{match.league}</span>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-col items-center flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border-2 border-[#F59E0B] overflow-hidden p-2 shadow-lg">
                      <img src={match.homeLogo} alt={match.homeTeam} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xs font-bold text-center mt-2 truncate w-20 text-white">
                      {match.homeTeam}
                    </span>
                  </div>
                  <div className="px-2">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                      VS
                    </span>
                  </div>
                  <div className="flex flex-col items-center flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border-2 border-[#F59E0B] overflow-hidden p-2 shadow-lg">
                      <img src={match.awayLogo} alt={match.awayTeam} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xs font-bold text-center mt-2 truncate w-20 text-white">
                      {match.awayTeam}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-white">Home <span className="text-[#06B6D4]">{match.probabilities.homeWin}%</span></span>
                    <span className="text-white">Draw <span className="text-gray-400">{match.probabilities.draw}%</span></span>
                    <span className="text-white">Away <span className="text-[#F59E0B]">{match.probabilities.awayWin}%</span></span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/50 overflow-hidden flex">
                    <div style={{ width: `${match.probabilities.homeWin}%` }} className="bg-[#06B6D4]" />
                    <div style={{ width: `${match.probabilities.draw}%` }} className="bg-gray-500" />
                    <div style={{ width: `${match.probabilities.awayWin}%` }} className="bg-[#F59E0B]" />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <Target className="h-4 w-4 text-[#F59E0B]" />
                      {match.aiTip}
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-black/40 px-3 py-2 rounded-lg border border-white/10">
                    <span className="text-xs font-semibold text-gray-400">AI Confidence</span>
                    <div className="flex items-center gap-1.5 text-sm font-black text-[#F59E0B]">
                      <ShieldCheck className="h-4 w-4" />
                      {match.aiConfidence}%
                    </div>
                  </div>
                </div>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
