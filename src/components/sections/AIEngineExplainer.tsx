"use client";

import React from "react";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";
import { Database, Cpu, Activity, CheckCircle } from "lucide-react";

export default function AIEngineExplainer() {
  const steps = [
    {
      icon: <Database className="h-8 w-8 text-secondary" />,
      title: "Data Collection",
      desc: "Ingesting millions of data points including player telemetry, weather conditions, historical form, and xG statistics.",
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "Machine Learning Analysis",
      desc: "Our neural network processes the data to identify hidden patterns that traditional bookmakers and analysts miss.",
    },
    {
      icon: <Activity className="h-8 w-8 text-accent" />,
      title: "Match Simulation",
      desc: "Running over 10,000 Monte Carlo simulations per match to accurately map out probability distributions.",
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-emerald-500" />,
      title: "Prediction Generation",
      desc: "Outputting actionable insights with high-confidence win probabilities and exact score forecasts.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30 border-b border-border tech-pitch-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-14 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            How Our AI Works
          </h2>
          <p className="text-base text-muted-foreground mt-4">
            A transparent look into our 4-step algorithmic pipeline that powers the most accurate football predictions on the market.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <StaggerItem key={idx} className="relative">
              {/* Connector line for desktop */}
              {idx !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-border to-transparent z-0" />
              )}
              
              <HoverScale className="glass rounded-3xl p-8 relative z-10 h-full flex flex-col items-center text-center hover:border-primary/50 transition-all duration-300">
                <div className="h-20 w-20 rounded-full bg-card border border-border shadow-lg flex items-center justify-center mb-6 relative">
                  <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse-slow" />
                  {step.icon}
                  <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-foreground text-background text-[10px] font-black flex items-center justify-center">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
