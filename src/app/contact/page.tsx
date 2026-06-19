"use client";

import React, { useState } from "react";
import { Mail, Clock, MapPin, Send, CheckCircle, MessageSquare } from "lucide-react";
import { FadeIn } from "@/components/animations/Motion";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Query");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters long.");
      setIsSubmitting(false);
      return;
    }

    // Simulate API transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 tech-pitch-bg py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center md:text-left space-y-4 mb-12">
          <h1 className="text-3xl font-extrabold sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-blue">
            Get in Touch
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Have questions about our neural networks, predictions telemetry, or interested in database API integrations? Leave a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Support Information Card */}
          <div className="space-y-6 lg:col-span-1">
            <FadeIn className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-6">
              <h3 className="text-lg font-bold text-foreground">Support Operations</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Our support team is available during standard business hours to address mathematical queries, bug logs, or telemetry issues.
              </p>

              <div className="space-y-4 pt-4 border-t border-border">
                {/* Email item */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-foreground">API & Business Inquiries</div>
                    <a href="mailto:api@footballaihub.com" className="text-muted-foreground hover:underline">
                      api@footballaihub.com
                    </a>
                  </div>
                </div>

                {/* Clock hours item */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <Clock className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-foreground">Working Hours</div>
                    <p className="text-muted-foreground">Mon - Fri: 09:00 - 18:00 UTC</p>
                  </div>
                </div>

                {/* Address item */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-foreground">Tech Pitch HQ</div>
                    <p className="text-muted-foreground">
                      London Innovation Hub, <br />
                      Finsbury Pavement, London, EC2A
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Form Area */}
          <div className="lg:col-span-2">
            <FadeIn className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Message Transmitted</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Thank you for contacting Football AI Hub. Our telemetry team has logged your submission and will respond within 24-48 business hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="rounded-xl border border-border px-6 py-2.5 text-sm font-semibold hover:bg-muted transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <span>Transmit Message</span>
                  </h3>

                  {error && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs font-semibold text-red-500">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold text-muted-foreground uppercase">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  {/* Subject selector */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-bold text-muted-foreground uppercase">
                      Topic / Inquiry
                    </label>
                    <select
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all cursor-pointer"
                    >
                      <option value="General Query">General Query</option>
                      <option value="AI Engine Technicalities">AI Engine Technicalities</option>
                      <option value="API Database Partnerships">API Database Partnerships</option>
                      <option value="Advertising / Sponsorships">Advertising / Sponsorships</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-muted-foreground uppercase">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Detail your request here (minimum 10 characters)..."
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow hover:bg-primary/95 hover:shadow-lg transition-all glow-blue gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Transmitting logs...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Transmit Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
