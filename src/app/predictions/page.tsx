"use client";

import React, { useState, useMemo } from "react";
import { mockPredictions } from "@/data/mockPredictions";
import { Search, Filter, ShieldCheck, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

export default function PredictionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeague, setSelectedLeague] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("ALL"); // ALL, LIVE, UPCOMING
  const [expandedMatchId, setExpandedMatchId] = useState<string | null>(null);

  // Extract unique leagues for filter dropdown
  const leagues = useMemo(() => {
    const allLeagues = mockPredictions.map((m) => m.league);
    return ["All", ...Array.from(new Set(allLeagues))];
  }, []);

  // Filter predictions based on league, status, and search query
  const filteredPredictions = useMemo(() => {
    return mockPredictions.filter((match) => {
      const matchesSearch =
        match.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
        match.awayTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
        match.league.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLeague = selectedLeague === "All" || match.league === selectedLeague;

      const matchesStatus =
        selectedStatus === "ALL" ||
        (selectedStatus === "LIVE" && match.status === "LIVE") ||
        (selectedStatus === "UPCOMING" && match.status === "UPCOMING");

      return matchesSearch && matchesLeague && matchesStatus;
    });
  }, [searchQuery, selectedLeague, selectedStatus]);

  const toggleExpand = (id: string) => {
    setExpandedMatchId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 tech-pitch-bg py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center md:text-left space-y-4 mb-10">
          <h1 className="text-3xl font-extrabold sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-blue">
            AI Predictions & Probabilities
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Real-time probability matrix calculated by our neural network algorithms. Filter by league, status, or search for your favorite club fixtures.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-card border border-border p-4 rounded-2xl shadow-md">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search team or league..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground"
            />
          </div>

          {/* League Filter */}
          <div className="relative flex items-center">
            <Filter className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select
              value={selectedLeague}
              onChange={(e) => setSelectedLeague(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all appearance-none cursor-pointer"
            >
              {leagues.map((league) => (
                <option key={league} value={league}>
                  {league === "All" ? "All Leagues" : league}
                </option>
              ))}
            </select>
          </div>

          {/* Status Tabs */}
          <div className="grid grid-cols-3 gap-1 bg-background border border-border p-1 rounded-xl">
            {(["ALL", "LIVE", "UPCOMING"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`py-2 rounded-lg text-xs font-black transition-all ${
                  selectedStatus === status
                    ? "bg-primary text-white shadow glow-blue"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Predictions Feed */}
        {filteredPredictions.length > 0 ? (
          <StaggerContainer className="space-y-4">
            {filteredPredictions.map((match) => {
              const isExpanded = expandedMatchId === match.id;
              return (
                <StaggerItem key={match.id}>
                  <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/20">
                    {/* Main Banner Info */}
                    <div
                      onClick={() => toggleExpand(match.id)}
                      className="p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer select-none"
                    >
                      {/* League/Time info */}
                      <div className="flex flex-row md:flex-col items-center md:items-start justify-between w-full md:w-auto gap-2">
                        <div className="flex items-center space-x-2 text-xs font-bold text-muted-foreground bg-muted/50 border border-border px-2.5 py-1 rounded-lg">
                          <span>{match.leagueFlag}</span>
                          <span>{match.league}</span>
                        </div>
                        <div className="flex items-center space-x-2 mt-0 md:mt-2">
                          {match.status === "LIVE" ? (
                            <span className="inline-flex items-center rounded bg-red-600/10 px-2 py-0.5 text-xs font-black text-red-500 border border-red-600/20 animate-pulse">
                              LIVE • {match.liveMinute}&apos;
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-muted-foreground">
                              {match.date} • {match.time}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Teams Matchup Display */}
                      <div className="flex items-center justify-center flex-1 w-full md:max-w-md gap-4">
                        <div className="flex items-center space-x-3 justify-end flex-1">
                          <span className="text-sm sm:text-base font-black text-foreground text-right truncate max-w-28 sm:max-w-40">
                            {match.homeTeam}
                          </span>
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-muted border border-border text-sm font-bold text-foreground">
                            {match.homeLogo}
                          </div>
                        </div>

                        <div className="text-center px-2">
                          {match.status === "LIVE" ? (
                            <span className="text-xl sm:text-2xl font-black text-primary dark:text-secondary bg-primary/5 border border-primary/20 rounded-lg px-3 py-1">
                              {match.liveScore?.home} - {match.liveScore?.away}
                            </span>
                          ) : (
                            <span className="text-xs font-black text-muted-foreground bg-muted border border-border px-2.5 py-1 rounded-md">
                              VS
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-3 justify-start flex-1">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-muted border border-border text-sm font-bold text-foreground">
                            {match.awayLogo}
                          </div>
                          <span className="text-sm sm:text-base font-black text-foreground text-left truncate max-w-28 sm:max-w-40">
                            {match.awayTeam}
                          </span>
                        </div>
                      </div>

                      {/* AI Tip Display */}
                      <div className="flex items-center justify-between w-full md:w-auto gap-4 border-t md:border-t-0 border-border pt-4 md:pt-0">
                        <div className="flex flex-col text-left md:text-right">
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                            AI Best Bet
                          </span>
                          <span className="text-sm sm:text-base font-black text-foreground">
                            {match.aiTip}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex flex-col text-right">
                            <span className="text-[9px] font-semibold text-muted-foreground uppercase">
                              Confidence
                            </span>
                            <span className="text-xs font-black text-emerald-500">
                              {match.aiConfidence}%
                            </span>
                          </div>
                          <div className="rounded-lg bg-emerald-500/10 p-1.5 border border-emerald-500/20 text-emerald-500">
                            <ShieldCheck className="h-5 w-5" />
                          </div>
                        </div>
                        <button className="text-muted-foreground hover:text-foreground">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Probability Matrix Overlay Bar */}
                    <div className="h-1.5 w-full bg-muted flex">
                      <div
                        style={{ width: `${match.probabilities.homeWin}%` }}
                        className="bg-primary"
                        title={`Home Win: ${match.probabilities.homeWin}%`}
                      />
                      <div
                        style={{ width: `${match.probabilities.draw}%` }}
                        className="bg-muted-foreground/30"
                        title={`Draw: ${match.probabilities.draw}%`}
                      />
                      <div
                        style={{ width: `${match.probabilities.awayWin}%` }}
                        className="bg-accent"
                        title={`Away Win: ${match.probabilities.awayWin}%`}
                      />
                    </div>

                    {/* Expandable Details Section */}
                    {isExpanded && (
                      <div className="p-5 md:p-6 bg-background/50 border-t border-border space-y-6">
                        {/* Probability Detailed Figures */}
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="rounded-xl bg-card border border-border p-3">
                            <div className="text-xs font-semibold text-muted-foreground">Home Win</div>
                            <div className="text-lg font-extrabold text-primary mt-1">
                              {match.probabilities.homeWin}%
                            </div>
                            <div className="text-[10px] font-bold text-muted-foreground mt-0.5">
                              Odds: {match.odds.home.toFixed(2)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-card border border-border p-3">
                            <div className="text-xs font-semibold text-muted-foreground">Draw</div>
                            <div className="text-lg font-extrabold text-muted-foreground mt-1">
                              {match.probabilities.draw}%
                            </div>
                            <div className="text-[10px] font-bold text-muted-foreground mt-0.5">
                              Odds: {match.odds.draw.toFixed(2)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-card border border-border p-3">
                            <div className="text-xs font-semibold text-muted-foreground">Away Win</div>
                            <div className="text-lg font-extrabold text-accent mt-1">
                              {match.probabilities.awayWin}%
                            </div>
                            <div className="text-[10px] font-bold text-muted-foreground mt-0.5">
                              Odds: {match.odds.away.toFixed(2)}
                            </div>
                          </div>
                        </div>

                        {/* Form and Facts Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                          {/* Recent Form */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                              Recent League Form
                            </h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-semibold">{match.homeTeam}</span>
                                <div className="flex space-x-1.5">
                                  {match.form.home.map((result, i) => (
                                    <span
                                      key={i}
                                      className={`h-6 w-6 rounded flex items-center justify-center text-[10px] font-black text-white ${
                                        result === "W"
                                          ? "bg-emerald-600"
                                          : result === "D"
                                          ? "bg-yellow-600"
                                          : "bg-red-600"
                                      }`}
                                    >
                                      {result}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-semibold">{match.awayTeam}</span>
                                <div className="flex space-x-1.5">
                                  {match.form.away.map((result, i) => (
                                    <span
                                      key={i}
                                      className={`h-6 w-6 rounded flex items-center justify-center text-[10px] font-black text-white ${
                                        result === "W"
                                          ? "bg-emerald-600"
                                          : result === "D"
                                          ? "bg-yellow-600"
                                          : "bg-red-600"
                                      }`}
                                    >
                                      {result}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* AI Telemetry Key Fact */}
                          <div className="rounded-xl border border-primary/10 bg-primary/5 p-4 flex items-start space-x-3">
                            <AlertCircle className="h-5 w-5 text-primary dark:text-secondary flex-shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-primary dark:text-secondary uppercase tracking-wider">
                                Model Insight
                              </span>
                              <p className="text-xs text-foreground leading-relaxed">
                                {match.keyFact}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Extra analysis footer */}
                        <div className="text-right pt-2 border-t border-border/50 text-[10px] text-muted-foreground">
                          Predicted Scoreline: <span className="font-bold text-foreground text-xs">{match.predictedScore}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        ) : (
          <FadeIn className="text-center py-16 bg-card border border-border rounded-2xl">
            <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground animate-bounce" />
            <h3 className="mt-4 text-lg font-bold text-foreground">No Predictions Found</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
              We couldn&apos;t find any matches matching your search criteria. Try adjusting your filters.
            </p>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
