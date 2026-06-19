"use client";

import React from "react";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";
import { Check, X, Zap } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Basic predictions to get you started.",
      features: [
        { name: "3 Daily Match Predictions", included: true },
        { name: "Basic Win/Draw/Loss Odds", included: true },
        { name: "League Standings", included: true },
        { name: "Live Match Center", included: false },
        { name: "AI Confidence Ratings", included: false },
        { name: "Exact Score Predictions", included: false },
      ],
      buttonText: "Start Free",
      highlight: false
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      desc: "For serious bettors and analysts.",
      features: [
        { name: "Unlimited Match Predictions", included: true },
        { name: "Advanced Odds & Value Bets", included: true },
        { name: "Full Live Match Center", included: true },
        { name: "AI Confidence Ratings", included: true },
        { name: "Exact Score Predictions", included: false },
        { name: "API Access", included: false },
      ],
      buttonText: "Upgrade to Pro",
      highlight: true
    },
    {
      name: "Premium",
      price: "$49",
      period: "per month",
      desc: "The ultimate edge with raw data access.",
      features: [
        { name: "Everything in Pro", included: true },
        { name: "Exact Score Predictions", included: true },
        { name: "Player Prop Predictions", included: true },
        { name: "Raw Data Export (CSV/JSON)", included: true },
        { name: "API Access", included: true },
        { name: "1-on-1 Strategy Session", included: true },
      ],
      buttonText: "Go Premium",
      highlight: false
    }
  ];

  return (
    <section className="py-20 bg-muted/20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-14 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base text-muted-foreground mt-4">
            Invest in data. Stop guessing.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <StaggerItem key={idx}>
              <HoverScale className={`h-full rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${plan.highlight ? 'bg-primary border-primary shadow-[0_0_40px_rgba(37,99,235,0.2)] scale-105 z-10' : 'bg-card border-border border'}`}>
                {plan.highlight && (
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 rounded-bl-xl text-xs font-black uppercase tracking-widest flex items-center gap-1">
                    <Zap className="h-3 w-3" /> Most Popular
                  </div>
                )}
                
                <div>
                  <h3 className={`text-2xl font-bold ${plan.highlight ? 'text-white' : 'text-foreground'}`}>{plan.name}</h3>
                  <p className={`text-sm mt-2 ${plan.highlight ? 'text-blue-100' : 'text-muted-foreground'}`}>{plan.desc}</p>
                  
                  <div className="mt-6 mb-8 flex items-baseline gap-2">
                    <span className={`text-5xl font-black ${plan.highlight ? 'text-white' : 'text-foreground'}`}>{plan.price}</span>
                    <span className={`text-sm font-semibold ${plan.highlight ? 'text-blue-200' : 'text-muted-foreground'}`}>/{plan.period}</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        {feat.included ? (
                          <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                            <Check className="h-3 w-3" />
                          </div>
                        ) : (
                          <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? 'bg-blue-900/30 text-blue-300' : 'bg-muted text-muted-foreground'}`}>
                            <X className="h-3 w-3" />
                          </div>
                        )}
                        <span className={`text-sm ${feat.included ? (plan.highlight ? 'text-white' : 'text-foreground') : (plan.highlight ? 'text-blue-200 opacity-70' : 'text-muted-foreground opacity-70')}`}>
                          {feat.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/register"
                  className={`w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center transition-all ${
                    plan.highlight 
                      ? 'bg-white text-primary hover:bg-gray-50' 
                      : 'bg-muted text-foreground hover:bg-primary hover:text-white'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
