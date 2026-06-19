"use client";

import React from "react";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex J.",
      role: "Professional Bettor",
      content: "The confidence percentages on the Live Match Center are insane. It's completely changed how I approach in-play markets. Worth every penny of the Pro tier.",
      rating: 5,
      avatar: "AJ"
    },
    {
      name: "Marcus T.",
      role: "Football Analyst",
      content: "I've backtested their data against my own models, and their neural network consistently outperforms traditional xG models. The UI is just the icing on the cake.",
      rating: 5,
      avatar: "MT"
    },
    {
      name: "Sarah L.",
      role: "Casual Fan",
      content: "I don't even bet, I just love knowing the statistical probabilities before a big Champions League match. The interface is stunning and so easy to read.",
      rating: 5,
      avatar: "SL"
    }
  ];

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-14 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Trusted by the Best
          </h2>
          <p className="text-base text-muted-foreground mt-4">
            Join thousands of users leveraging AI to gain an edge.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <StaggerItem key={idx}>
              <HoverScale className="glass-light dark:glass rounded-3xl p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/90 italic leading-relaxed mb-8">
                    &quot;{test.content}&quot;
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 text-primary border border-primary/30 flex items-center justify-center font-black text-lg">
                    {test.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{test.name}</div>
                    <div className="text-xs text-muted-foreground">{test.role}</div>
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
