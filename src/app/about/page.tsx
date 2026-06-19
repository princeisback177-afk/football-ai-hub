"use client";

import React from "react";
import { mockAccuracyTelemetry } from "@/data/mockPredictions";
import { Cpu, Server, ShieldCheck, Database, FileLineChart, Sparkles } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 tech-pitch-bg py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center md:text-left space-y-4 mb-12">
          <h1 className="text-3xl font-extrabold sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-blue">
            About the Predictive AI Engine
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Inside the mathematical model, spatial algorithms, and machine learning telemetry powering our predictive football forecasts.
          </p>
        </div>

        {/* Hero Concept Card */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <FadeIn className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary dark:text-secondary border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Neural Net Architecture v4.8</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black leading-tight text-foreground">
                How We Compute Match Probabilities
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Unlike simple statistics, our system runs a multi-layered recurrent neural network (RNN) designed specifically for sports dynamics. The engine ingests thousands of parameters per match, simulating gameplay sequence-by-sequence to compute the statistical bounds of football outcomes.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                By modeling player fatigue curves, defensive spatial positioning, transition speed index, and goalkeeper shot-stopping expected matrices, we build a granular simulation rather than checking general historical win/loss ratios.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6 mt-6 text-center">
              <div>
                <div className="text-xs font-bold text-muted-foreground">Simulation Depth</div>
                <div className="text-base sm:text-xl font-extrabold text-foreground mt-1">100k Runs/Game</div>
              </div>
              <div>
                <div className="text-xs font-bold text-muted-foreground">Parameter Index</div>
                <div className="text-base sm:text-xl font-extrabold text-primary dark:text-secondary mt-1">2,400+ Attributes</div>
              </div>
              <div>
                <div className="text-xs font-bold text-muted-foreground">Latency</div>
                <div className="text-base sm:text-xl font-extrabold text-foreground mt-1">&lt; 150ms / Match</div>
              </div>
            </div>
          </FadeIn>

          {/* Core Pipeline Pipeline */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between">
            <h3 className="text-base font-bold text-foreground mb-4">AI Processing Pipeline</h3>
            <div className="space-y-4 flex-grow flex flex-col justify-center">
              {/* Step 1 */}
              <div className="flex items-center space-x-3">
                <div className="rounded-lg bg-muted border border-border p-2 text-primary">
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-black tracking-wide uppercase text-foreground">1. Ingest Stats</div>
                  <p className="text-[10px] text-muted-foreground">Raw metric aggregation, form indices, and medical updates.</p>
                </div>
              </div>
              {/* Arrow */}
              <div className="h-4 w-0.5 bg-border ml-4.5" />
              {/* Step 2 */}
              <div className="flex items-center space-x-3">
                <div className="rounded-lg bg-muted border border-border p-2 text-secondary">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-black tracking-wide uppercase text-foreground">2. Spatial Processing</div>
                  <p className="text-[10px] text-muted-foreground">Calculating team shape matrices and pressing intensities.</p>
                </div>
              </div>
              {/* Arrow */}
              <div className="h-4 w-0.5 bg-border ml-4.5" />
              {/* Step 3 */}
              <div className="flex items-center space-x-3">
                <div className="rounded-lg bg-muted border border-border p-2 text-accent">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-black tracking-wide uppercase text-foreground">3. Monte Carlo Runs</div>
                  <p className="text-[10px] text-muted-foreground">Simulating the upcoming match 100,000 times sequence-by-sequence.</p>
                </div>
              </div>
              {/* Arrow */}
              <div className="h-4 w-0.5 bg-border ml-4.5" />
              {/* Step 4 */}
              <div className="flex items-center space-x-3">
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2 text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-black tracking-wide uppercase text-emerald-400">4. Probabilities Output</div>
                  <p className="text-[10px] text-muted-foreground">Publishing final forecasts, confidence ratings, and betting odds tips.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Telemetry charts/bars section */}
        <section className="bg-card border border-border rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-border pb-6 mb-8 gap-4">
            <div>
              <h3 className="text-lg font-bold text-foreground">Engine Accuracy Telemetry</h3>
              <p className="text-xs text-muted-foreground">Monthly analytics tracking prediction win rates and betting yield output.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5 text-xs text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                <span>Accuracy %</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span>Yield Rate %</span>
              </div>
            </div>
          </div>

          <StaggerContainer className="space-y-6">
            {mockAccuracyTelemetry.map((data) => (
              <StaggerItem key={data.month}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-foreground w-12">{data.month}</span>
                    <span className="text-muted-foreground">
                      Won: {data.betsWon}/{data.totalBets}
                    </span>
                    <div className="flex items-center space-x-4">
                      <span className="text-primary">Acc: {data.accuracy}%</span>
                      <span className="text-accent">Yield: +{data.yieldPercent}%</span>
                    </div>
                  </div>

                  {/* Dual Bar chart */}
                  <div className="space-y-1">
                    {/* Accuracy bar */}
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        style={{ width: `${data.accuracy}%` }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                    {/* Yield bar scaled by factor of 4 for better visibility */}
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        style={{ width: `${data.yieldPercent * 4}%` }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Telemetry info footer banner */}
          <div className="mt-8 rounded-xl bg-muted p-4 flex items-start space-x-3 text-xs text-muted-foreground">
            <FileLineChart className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Data Verification:</strong> Our monthly telemetry is archived and validated against third-party bookmaker close prices. The win rate average represents general correct tips across major European leagues with a confidence rating exceeding 70%.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
