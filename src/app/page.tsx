"use client";

import React from "react";
import Link from "next/link";
import { mockPredictions, mockAIEngineStats } from "@/data/mockPredictions";
import { mockNews } from "@/data/mockNews";
import { Brain, Cpu, Zap, ArrowRight, Play, CheckCircle } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";

export default function HomePage() {
  // Get live matches or first 3 upcoming matches for homepage preview
  const liveMatches = mockPredictions.filter((m) => m.status === "LIVE");
  const upcomingPreview = mockPredictions.filter((m) => m.status === "UPCOMING").slice(0, 2);
  const featuredMatches = [...liveMatches, ...upcomingPreview];
  const newsPreview = mockNews.slice(0, 3);

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300 tech-pitch-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 border-b border-border">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <StaggerContainer className="text-center space-y-6 max-w-4xl mx-auto">
            <StaggerItem className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-primary dark:text-secondary glow-blue">
              <Cpu className="h-4 w-4 animate-spin-slow text-secondary" />
              <span>Next-Gen Machine Learning Match Predictor</span>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl bg-gradient-to-b from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                Football Intelligence, <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent glow-blue">
                  Powered by AI
                </span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                Unlock high-fidelity football match outcomes. Our neural network processes player metrics, team telemetry, and live forms to calculate precise match probabilities.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/predictions"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg hover:shadow-xl hover:bg-primary/95 transition-all duration-300 glow-blue gap-2"
              >
                <Zap className="h-5 w-5 text-secondary" />
                Explore Predictions
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-border bg-card px-8 py-4 text-base font-semibold text-foreground hover:bg-muted transition-all duration-300 gap-2"
              >
                <span>How the Engine Works</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* AI Telemetry Quick Stats */}
      <section className="py-12 bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <StaggerItem className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary glow-blue">
                {mockAIEngineStats.winRate}%
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-wider text-muted-foreground uppercase mt-2">
                Average Win Rate
              </div>
            </StaggerItem>

            <StaggerItem className="p-6 rounded-2xl border border-border bg-card hover:border-accent/30 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-accent glow-gold">
                +{mockAIEngineStats.yieldRate}%
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-wider text-muted-foreground uppercase mt-2">
                Compound Yield
              </div>
            </StaggerItem>

            <StaggerItem className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground">
                {mockAIEngineStats.totalPredictions}+
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-wider text-muted-foreground uppercase mt-2">
                Matches Analyzed
              </div>
            </StaggerItem>

            <StaggerItem className="p-6 rounded-2xl border border-border bg-card hover:border-accent/30 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary">
                {mockAIEngineStats.profitableMonths}/12
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-wider text-muted-foreground uppercase mt-2">
                Profitable Months
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Predictions Grid */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Featured Predictions
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Top probability outcomes calculated by our neural networks.
            </p>
          </div>
          <Link
            href="/predictions"
            className="inline-flex items-center text-sm font-bold text-primary dark:text-secondary hover:underline group"
          >
            <span>View All Live Predictions</span>
            <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {featuredMatches.map((match) => (
            <StaggerItem key={match.id}>
              <HoverScale className="h-full rounded-2xl border border-border bg-card p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                {match.status === "LIVE" && (
                  <div className="absolute top-0 right-0 rounded-bl-xl bg-red-600 px-3 py-1 text-[10px] font-black tracking-widest text-white animate-pulse">
                    LIVE • {match.liveMinute}&apos;
                  </div>
                )}

                <div>
                  {/* League header */}
                  <div className="flex items-center space-x-2 text-xs font-semibold text-muted-foreground">
                    <span>{match.leagueFlag}</span>
                    <span>{match.league}</span>
                  </div>

                  {/* Teams info */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-col items-center flex-1">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted border border-border text-lg font-bold text-foreground">
                        {match.homeLogo}
                      </div>
                      <span className="text-sm font-bold text-center mt-2 truncate w-24">
                        {match.homeTeam}
                      </span>
                    </div>

                    <div className="flex flex-col items-center px-4">
                      {match.status === "LIVE" ? (
                        <span className="text-2xl font-black text-primary dark:text-secondary">
                          {match.liveScore?.home} - {match.liveScore?.away}
                        </span>
                      ) : (
                        <span className="text-xs font-black tracking-widest text-muted-foreground bg-muted/50 border border-border px-2 py-1 rounded">
                          {match.time}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                        VS
                      </span>
                    </div>

                    <div className="flex flex-col items-center flex-1">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted border border-border text-lg font-bold text-foreground">
                        {match.awayLogo}
                      </div>
                      <span className="text-sm font-bold text-center mt-2 truncate w-24">
                        {match.awayTeam}
                      </span>
                    </div>
                  </div>

                  {/* Probability Bar */}
                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-primary dark:text-secondary">Home ({match.probabilities.homeWin}%)</span>
                      <span className="text-muted-foreground">Draw ({match.probabilities.draw}%)</span>
                      <span className="text-accent">Away ({match.probabilities.awayWin}%)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden flex">
                      <div
                        style={{ width: `${match.probabilities.homeWin}%` }}
                        className="bg-primary"
                      />
                      <div
                        style={{ width: `${match.probabilities.draw}%` }}
                        className="bg-muted-foreground/30"
                      />
                      <div
                        style={{ width: `${match.probabilities.awayWin}%` }}
                        className="bg-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* AI Tip Summary */}
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      AI Tip
                    </span>
                    <span className="text-sm font-black text-foreground">
                      {match.aiTip}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 rounded-lg bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span>{match.aiConfidence}% Conf.</span>
                  </div>
                </div>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Latest News Preview Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Tactical Insights & News
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                Data-driven match analysis, injury telemetry, and football news.
              </p>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center text-sm font-bold text-primary dark:text-secondary hover:underline group"
            >
              <span>Read More Articles</span>
              <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {newsPreview.map((article) => (
              <StaggerItem key={article.id}>
                <HoverScale className="h-full rounded-2xl border border-border bg-background overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                  <div>
                    {/* Futuristic card image gradient placeholder */}
                    <div className={`h-48 w-full bg-gradient-to-tr ${article.imagePlaceholderColor} relative flex items-center justify-center p-6 border-b border-border`}>
                      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:16px_16px]" />
                      <Brain className="h-12 w-12 text-secondary opacity-30 animate-pulse-slow" />
                      <span className="absolute bottom-4 left-4 rounded bg-primary/20 px-2 py-0.5 text-xs font-black tracking-widest text-secondary border border-primary/45 uppercase">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center text-xs font-semibold text-muted-foreground space-x-2">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                        <Link href="/news">{article.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between border-t border-border/50 mt-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      By {article.author}
                    </span>
                    <Link
                      href="/news"
                      className="text-xs font-bold text-primary dark:text-secondary inline-flex items-center group-hover:underline"
                    >
                      Read article <ArrowRight className="h-3 w-3 ml-1" />
                    </Link>
                  </div>
                </HoverScale>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Futuristic Newsletter CTA Section */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 md:p-12 shadow-2xl glow-blue">
          {/* Decorative background grid and flows */}
          <div className="absolute inset-0 bg-tech-pitch-bg opacity-10" />
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Get AI Forecasts Direct to Your Inbox
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Join our premium newsletter list to receive weekly statistical forecasts, computer model analysis updates, and seasonal telemetry reports.
              </p>
            </div>
            <div className="w-full max-w-md">
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="flex-grow rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow hover:bg-primary/95 transition-all glow-blue flex items-center justify-center gap-1.5"
                >
                  <Play className="h-4 w-4 fill-white text-white" />
                  <span>Subscribe</span>
                </button>
              </form>
              <p className="text-[10px] text-muted-foreground text-center sm:text-left mt-2">
                We value your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
