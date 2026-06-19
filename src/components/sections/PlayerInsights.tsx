"use client";

import React from "react";
import { topScorers, topAssists, highestRated, PlayerInsight } from "@/data/mockPlayers";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const InsightCard = ({ title, data }: { title: string, data: PlayerInsight[] }) => (
  <div className="bg-card rounded-3xl border border-border overflow-hidden">
    <div className="p-6 border-b border-border bg-muted/30">
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
    </div>
    <div className="divide-y divide-border">
      {data.map((player, idx) => (
        <HoverScale key={player.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors group">
          <div className="flex items-center gap-4">
            {player.photoUrl ? (
              <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-border shadow-md shrink-0 bg-muted">
                <img src={player.photoUrl} alt={player.name} className="h-full w-full object-cover object-top" />
              </div>
            ) : (
              <div className={`h-12 w-12 rounded-full flex items-center justify-center text-white font-black text-lg ${player.avatarPlaceholder} shadow-md shrink-0`}>
                {player.name.charAt(0)}
              </div>
            )}
            <div>
              <div className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                {idx + 1}. {player.name}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {player.team} <span className="opacity-50 mx-1">•</span> {player.league}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-right">
            <div>
              <div className="font-black text-lg text-foreground">{player.statValue}</div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{player.statLabel}</div>
            </div>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-border">
              {player.trend === "up" && <TrendingUp className="h-4 w-4 text-emerald-500" />}
              {player.trend === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
              {player.trend === "neutral" && <Minus className="h-4 w-4 text-gray-400" />}
            </div>
          </div>
        </HoverScale>
      ))}
    </div>
  </div>
);

export default function PlayerInsights() {
  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Player Insights
          </h2>
          <p className="text-base text-muted-foreground mt-2 max-w-2xl mx-auto">
            Deep statistical tracking of top performers across major European leagues.
          </p>
        </FadeIn>

        <StaggerContainer className="grid lg:grid-cols-3 gap-8">
          <StaggerItem>
            <InsightCard title="Top Scorers" data={topScorers} />
          </StaggerItem>
          <StaggerItem>
            <InsightCard title="Top Assists" data={topAssists} />
          </StaggerItem>
          <StaggerItem>
            <InsightCard title="Highest Rated" data={highestRated} />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
