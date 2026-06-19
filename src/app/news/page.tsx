"use client";

import React, { useState, useMemo } from "react";
import { mockNews, NewsArticle } from "@/data/mockNews";
import { Search, Brain, Clock, User, X, ChevronRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/Motion";

export default function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const allCategories = mockNews.map((n) => n.category);
    return ["All", ...Array.from(new Set(allCategories))];
  }, []);

  // Filter articles based on query and category
  const filteredArticles = useMemo(() => {
    return mockNews.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 tech-pitch-bg py-12 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center md:text-left space-y-4 mb-10">
          <h1 className="text-3xl font-extrabold sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-blue">
            Football Intelligence & News
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Stay ahead with advanced tactical insights, transfer matchmakings, injury probability forecasting, and deep supercomputer game reviews.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-card border border-border p-4 rounded-2xl shadow-sm items-center justify-between">
          {/* Categories Tab list */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-black tracking-wide border transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-white border-primary glow-blue"
                    : "bg-background text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/80 transition-all placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* News Grid */}
        {filteredArticles.length > 0 ? (
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <StaggerItem key={article.id}>
                <HoverScale
                  onClick={() => setActiveArticle(article)}
                  className="h-full rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/20"
                >
                  <div>
                    {/* Visual Card Top */}
                    <div className={`h-48 w-full bg-gradient-to-br ${article.imagePlaceholderColor} relative flex items-center justify-center p-6 border-b border-border`}>
                      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:16px_16px]" />
                      <Brain className="h-10 w-10 text-secondary opacity-25" />
                      <span className="absolute bottom-4 left-4 rounded bg-primary/20 px-2 py-0.5 text-xs font-black tracking-widest text-secondary border border-primary/30 uppercase">
                        {article.category}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <div className="flex items-center text-xs font-semibold text-muted-foreground space-x-3">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" /> {article.author}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {article.readTime}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 pt-0 border-t border-border/50 mt-4 flex items-center justify-between">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                      {article.date}
                    </span>
                    <span className="text-xs font-bold text-primary dark:text-secondary inline-flex items-center gap-0.5">
                      Read full article <ChevronRight className="h-4.5 w-4.5" />
                    </span>
                  </div>
                </HoverScale>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <FadeIn className="text-center py-16 bg-card border border-border rounded-2xl">
            <Brain className="mx-auto h-12 w-12 text-muted-foreground animate-pulse-slow" />
            <h3 className="mt-4 text-lg font-bold text-foreground">No Articles Found</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
              We couldn&apos;t find any analysis logs matching your search. Adjust your filter keywords.
            </p>
          </FadeIn>
        )}
      </div>

      {/* Article Detail Drawer Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          <FadeIn className="w-full max-w-3xl rounded-3xl border border-border bg-card shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
            {/* Modal Image Header */}
            <div className={`h-40 sm:h-52 w-full bg-gradient-to-tr ${activeArticle.imagePlaceholderColor} relative p-6 flex flex-col justify-end border-b border-border flex-shrink-0`}>
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 rounded-full bg-black/45 p-2 text-white hover:bg-black/60 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="space-y-2">
                <span className="rounded bg-primary/30 px-2 py-0.5 text-[10px] font-black tracking-widest text-secondary border border-primary/45 uppercase">
                  {activeArticle.category}
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-white leading-tight pr-8">
                  {activeArticle.title}
                </h2>
              </div>
            </div>

            {/* Modal Meta and Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-sm sm:text-base">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground border-b border-border pb-4">
                <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-lg">
                  <User className="h-3.5 w-3.5" /> Author: {activeArticle.author}
                </span>
                <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-lg">
                  <Clock className="h-3.5 w-3.5" /> {activeArticle.readTime}
                </span>
                <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-lg">
                  Published: {activeArticle.date}
                </span>
              </div>

              {/* Paragraphs */}
              <div className="space-y-4 text-foreground/90 leading-relaxed font-normal">
                {activeArticle.content.map((p, index) => (
                  <p key={index}>{p}</p>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-muted border-t border-border flex items-center justify-end flex-shrink-0">
              <button
                onClick={() => setActiveArticle(null)}
                className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-primary/95 transition-all"
              >
                Close Article
              </button>
            </div>
          </FadeIn>
        </div>
      )}
    </div>
  );
}
