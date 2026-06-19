"use client";

import React, { useState } from "react";
import { premierLeagueTable, laLigaTable, championsLeagueTable, worldCupTable } from "@/data/mockTables";
import { FadeIn } from "@/components/animations/Motion";

export default function LeagueTables() {
  const [activeTab, setActiveTab] = useState<"PL" | "LL" | "CL" | "WC">("PL");

  const getActiveTable = () => {
    switch (activeTab) {
      case "PL": return premierLeagueTable;
      case "LL": return laLigaTable;
      case "CL": return championsLeagueTable;
      case "WC": return worldCupTable;
    }
  };

  const activeData = getActiveTable();

  return (
    <section className="py-20 bg-card border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              League Standings
            </h2>
            <p className="text-base text-muted-foreground mt-2">
              Current positions and AI form analysis.
            </p>
          </div>
          <div className="flex space-x-2 bg-muted p-1 rounded-xl border border-border">
            <button 
              onClick={() => setActiveTab("PL")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "PL" ? "bg-background shadow text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              Premier League
            </button>
            <button 
              onClick={() => setActiveTab("LL")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "LL" ? "bg-background shadow text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              La Liga
            </button>
            <button 
              onClick={() => setActiveTab("CL")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "CL" ? "bg-background shadow text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              Champions League
            </button>
            <button 
              onClick={() => setActiveTab("WC")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${activeTab === "WC" ? "bg-[#8a1538]/10 shadow text-[#8a1538] dark:text-[#F59E0B] border border-[#8a1538]/20" : "text-muted-foreground hover:text-foreground"}`}
            >
              🏆 World Cup
            </button>
          </div>
        </FadeIn>

        <FadeIn className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-muted text-muted-foreground uppercase tracking-wider text-xs font-bold border-y border-border">
              <tr>
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Club</th>
                <th className="px-6 py-4 text-center">MP</th>
                <th className="px-6 py-4 text-center">W</th>
                <th className="px-6 py-4 text-center">D</th>
                <th className="px-6 py-4 text-center">L</th>
                <th className="px-6 py-4 text-center">GD</th>
                <th className="px-6 py-4 text-center font-black text-foreground">Pts</th>
                <th className="px-6 py-4 text-center">Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {activeData.map((team) => (
                <tr key={team.id} className="hover:bg-muted/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative z-10 hover:z-20 bg-background">
                  <td className="px-6 py-4 font-bold">{team.position}</td>
                  <td className="px-6 py-4 font-bold text-foreground">{team.club}</td>
                  <td className="px-6 py-4 text-center">{team.played}</td>
                  <td className="px-6 py-4 text-center">{team.wins}</td>
                  <td className="px-6 py-4 text-center">{team.draws}</td>
                  <td className="px-6 py-4 text-center">{team.losses}</td>
                  <td className="px-6 py-4 text-center">{team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}</td>
                  <td className="px-6 py-4 text-center font-black text-primary">{team.points}</td>
                  <td className="px-6 py-4 text-center flex justify-center gap-1">
                    {team.form.map((f, i) => (
                      <span 
                        key={i} 
                        className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-bold text-white ${
                          f === "W" ? "bg-emerald-500" : f === "D" ? "bg-gray-400" : "bg-red-500"
                        }`}
                      >
                        {f}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>
      </div>
    </section>
  );
}
