"use client";

import React from "react";
import Link from "next/link";
import { Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem, CountUp } from "@/components/animations/Motion";
import Scene3D from "@/components/animations/Scene3D";
import { mockAIEngineStats } from "@/data/mockPredictions";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 md:pt-36 md:pb-32 border-b border-border bg-background">
      {/* Stadium Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.03] dark:opacity-[0.08]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518605368461-1ee7a5a87b32?auto=format&fit=crop&q=80&w=2000')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background" />

      {/* Glowing Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

      {/* 3D Floating Football */}
      <div className="absolute inset-0 top-0 left-0 w-full h-[80vh] flex items-center justify-center opacity-80 pointer-events-none sm:pointer-events-auto">
        <Scene3D />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <StaggerContainer className="text-center space-y-8 max-w-5xl mx-auto">
          <StaggerItem className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide text-primary dark:text-secondary glow-cyan">
            <ShieldCheck className="h-4 w-4" />
            <span>Premium AI Analytics Platform</span>
          </StaggerItem>

          <StaggerItem>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl bg-gradient-to-b from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
              Football Intelligence, <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-cyan-400 bg-clip-text text-transparent drop-shadow-sm glow-primary">
                Powered by AI
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Unlock high-fidelity football match outcomes. Our neural network processes player metrics, team telemetry, and live forms to calculate precise match probabilities.
            </p>
          </StaggerItem>

          <StaggerItem className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
            <Link
              href="/predictions"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-5 text-lg font-bold text-white shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:shadow-[0_0_60px_rgba(37,99,235,0.6)] hover:bg-primary/90 transition-all duration-300 gap-3 hover:-translate-y-1"
            >
              <Zap className="h-6 w-6 text-secondary" />
              Start Free Trial
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-border bg-card/50 backdrop-blur-md px-10 py-5 text-lg font-bold text-foreground hover:bg-muted transition-all duration-300 gap-3 hover:-translate-y-1"
            >
              <span>Explore Engine</span>
              <ArrowRight className="h-6 w-6" />
            </Link>
          </StaggerItem>

          {/* Trust Badges */}
          <StaggerItem className="pt-16 mt-8 border-t border-border/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <div className="text-2xl font-black text-foreground"><CountUp end={mockAIEngineStats.totalPredictions} suffix="+" /></div>
                <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Matches Analyzed</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-secondary"><CountUp end={mockAIEngineStats.winRate} suffix="%" /></div>
                <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Avg Win Rate</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-primary">Neural Net</div>
                <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">AI Powered</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-black text-accent">&lt; 1ms</div>
                <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Real-Time Data</div>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
