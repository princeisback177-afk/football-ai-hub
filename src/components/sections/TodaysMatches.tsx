"use client";

import React from "react";
import { mockPredictions } from "@/data/mockPredictions";
import { FadeIn, StaggerContainer, StaggerItem, TiltCard } from "@/components/animations/Motion";
import { ShieldCheck, Target } from "lucide-react";

export default function TodaysMatches() {
  const todaysMatches = mockPredictions.filter(m => m.status === "UPCOMING").slice(0, 4);

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-10 text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Today&apos;s Premium Picks
          </h2>
          <p className="text-base text-muted-foreground mt-2">
            Highest confidence predictions from our neural network algorithms.
          </p>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {todaysMatches.map((match) => (
            <StaggerItem key={match.id} className="h-full">
              <TiltCard className="glass h-full rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:glow-primary hover:border-primary/50 relative overflow-hidden bg-card/80 backdrop-blur-xl border border-border">
                <div className="absolute top-0 right-0 bg-primary px-3 py-1 text-xs font-bold text-white rounded-bl-xl shadow-md">
                  {match.time}
                </div>
                
                <div className="flex items-center space-x-2 text-xs font-semibold text-muted-foreground mb-4">
                  <span>{match.leagueFlag}</span>
                  <span>{match.league}</span>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-col items-center flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border border-border overflow-hidden p-2">
                      <img src={match.homeLogo} alt={match.homeTeam} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xs font-bold text-center mt-2 truncate w-20">
                      {match.homeTeam}
                    </span>
                  </div>
                  <div className="px-2">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest bg-muted px-2 py-1 rounded">
                      VS
                    </span>
                  </div>
                  <div className="flex flex-col items-center flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border border-border overflow-hidden p-2">
                      <img src={match.awayLogo} alt={match.awayTeam} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xs font-bold text-center mt-2 truncate w-20">
                      {match.awayTeam}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-foreground">Home <span className="text-primary">{match.probabilities.homeWin}%</span></span>
                    <span className="text-foreground">Draw <span className="text-muted-foreground">{match.probabilities.draw}%</span></span>
                    <span className="text-foreground">Away <span className="text-accent">{match.probabilities.awayWin}%</span></span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden flex">
                    <div style={{ width: `${match.probabilities.homeWin}%` }} className="bg-primary" />
                    <div style={{ width: `${match.probabilities.draw}%` }} className="bg-muted-foreground/30" />
                    <div style={{ width: `${match.probabilities.awayWin}%` }} className="bg-accent" />
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                      <Target className="h-4 w-4 text-primary" />
                      {match.aiTip}
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-card px-3 py-2 rounded-lg border border-border">
                    <span className="text-xs font-semibold text-muted-foreground">AI Confidence</span>
                    <div className="flex items-center gap-1.5 text-sm font-black text-emerald-500">
                      <ShieldCheck className="h-4 w-4" />
                      {match.aiConfidence}%
                    </div>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
