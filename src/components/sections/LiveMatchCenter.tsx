"use client";

import React from "react";
import { mockPredictions } from "@/data/mockPredictions";
import { FadeIn, HoverScale, CountUp, AnimatedRing } from "@/components/animations/Motion";
import { Radio } from "lucide-react";

export default function LiveMatchCenter() {
  const liveMatches = mockPredictions.filter(m => m.status === "LIVE");

  if (liveMatches.length === 0) return null;

  return (
    <section className="py-20 bg-muted/50 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-10 flex items-center gap-3">
          <div className="relative flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            Live Match Center <Radio className="h-6 w-6 text-red-500" />
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          {liveMatches.map((match) => (
            <HoverScale key={match.id} className="glass rounded-3xl p-6 sm:p-8 relative overflow-hidden border-border glow-blue">
              <div className="absolute top-0 right-0 bg-red-600 px-4 py-1.5 text-sm font-black text-white rounded-bl-2xl shadow-md animate-pulse">
                {match.liveMinute}&apos;
              </div>

              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col items-center flex-1">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-2 border-primary shadow-lg overflow-hidden p-3">
                    <img src={match.homeLogo} alt={match.homeTeam} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-lg font-bold text-center mt-3">
                    {match.homeTeam}
                  </span>
                </div>

                <div className="px-6 flex flex-col items-center">
                  <span className="text-5xl font-black text-foreground tabular-nums tracking-tighter">
                    <CountUp end={match.liveScore?.home || 0} duration={1} /> - <CountUp end={match.liveScore?.away || 0} duration={1} />
                  </span>
                </div>

                <div className="flex flex-col items-center flex-1">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-2 border-border shadow-lg overflow-hidden p-3">
                    <img src={match.awayLogo} alt={match.awayTeam} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-lg font-bold text-center mt-3">
                    {match.awayTeam}
                  </span>
                </div>
              </div>

              {/* In-Play Stats */}
              <div className="grid grid-cols-2 gap-4 border-t border-border/50 pt-6">
                {/* Possession Ring */}
                <div className="flex flex-col items-center">
                  <div className="text-xs font-bold mb-2 text-muted-foreground uppercase tracking-wider">Possession</div>
                  <AnimatedRing value={match.liveScore?.possession?.home || 50} color="#2563EB">
                    <span className="text-lg font-black text-foreground">
                      <CountUp end={match.liveScore?.possession?.home || 50} duration={2} suffix="%" />
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase">{match.homeTeam}</span>
                  </AnimatedRing>
                </div>

                {/* Shots on Target Ring */}
                <div className="flex flex-col items-center">
                  <div className="text-xs font-bold mb-2 text-muted-foreground uppercase tracking-wider">Shots on Target</div>
                  <AnimatedRing 
                    value={((match.liveScore?.shotsOnTarget?.home || 0) / ((match.liveScore?.shotsOnTarget?.home || 1) + (match.liveScore?.shotsOnTarget?.away || 0))) * 100} 
                    color="#06B6D4"
                  >
                    <span className="text-lg font-black text-foreground">
                      <CountUp end={match.liveScore?.shotsOnTarget?.home || 0} duration={2} />
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase">{match.homeTeam}</span>
                  </AnimatedRing>
                </div>
              </div>
            </HoverScale>
          ))}
        </div>
      </div>
    </section>
  );
}
