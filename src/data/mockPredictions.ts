export interface MatchPrediction {
  id: string;
  league: string;
  leagueFlag: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string; 
  awayLogo: string;
  date: string;
  time: string;
  status: "LIVE" | "UPCOMING" | "FINISHED";
  liveMinute?: number;
  liveScore?: { 
    home: number; 
    away: number; 
    possession?: { home: number; away: number };
    shotsOnTarget?: { home: number; away: number };
  };
  probabilities: {
    homeWin: number;
    draw: number;
    awayWin: number;
  };
  aiTip: string; // e.g. "Home Win", "Over 2.5 Goals", "Both Teams to Score"
  aiConfidence: number; // percentage, e.g. 84
  predictedScore: string; // e.g. "2-1"
  odds: {
    home: number;
    draw: number;
    away: number;
  };
  form: {
    home: string[]; // e.g. ["W", "W", "D", "L", "W"]
    away: string[];
  };
  keyFact: string;
}

export interface AIEngineStats {
  winRate: number;
  yieldRate: number;
  totalPredictions: number;
  profitableMonths: number;
}

export const mockAIEngineStats: AIEngineStats = {
  winRate: 74.8,
  yieldRate: 14.2,
  totalPredictions: 4320,
  profitableMonths: 11,
};

export const mockPredictions: MatchPrediction[] = [
  {
    id: "match-1",
    league: "Premier League",
    leagueFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    homeLogo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    date: "2026-06-19",
    time: "19:00",
    status: "LIVE",
    liveMinute: 62,
    liveScore: { 
      home: 1, 
      away: 0,
      possession: { home: 65, away: 35 },
      shotsOnTarget: { home: 6, away: 2 }
    },
    probabilities: {
      homeWin: 58,
      draw: 24,
      awayWin: 18,
    },
    aiTip: "Arsenal Win",
    aiConfidence: 78,
    predictedScore: "2-0",
    odds: {
      home: 1.72,
      draw: 3.80,
      away: 4.50,
    },
    form: {
      home: ["W", "W", "D", "W", "W"],
      away: ["D", "L", "W", "W", "D"],
    },
    keyFact: "Arsenal are unbeaten in their last 8 home matches against London opposition.",
  },
  {
    id: "match-2",
    league: "La Liga",
    leagueFlag: "🇪🇸",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeLogo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    date: "2026-06-20",
    time: "21:30",
    status: "UPCOMING",
    probabilities: {
      homeWin: 45,
      draw: 27,
      awayWin: 28,
    },
    aiTip: "Both Teams to Score (BTTS)",
    aiConfidence: 86,
    predictedScore: "2-2",
    odds: {
      home: 2.10,
      draw: 3.60,
      away: 3.20,
    },
    form: {
      home: ["W", "D", "W", "W", "L"],
      away: ["W", "W", "W", "D", "W"],
    },
    keyFact: "El Clásico has seen over 2.5 goals in 9 of their last 10 competitive meetings.",
  },
  {
    id: "match-3",
    league: "Champions League",
    leagueFlag: "🇪🇺",
    homeTeam: "Manchester City",
    awayTeam: "Bayern Munich",
    homeLogo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg",
    date: "2026-06-23",
    time: "20:00",
    status: "UPCOMING",
    probabilities: {
      homeWin: 54,
      draw: 25,
      awayWin: 21,
    },
    aiTip: "Over 2.5 Goals",
    aiConfidence: 81,
    predictedScore: "3-1",
    odds: {
      home: 1.85,
      draw: 3.90,
      away: 3.75,
    },
    form: {
      home: ["W", "W", "W", "D", "W"],
      away: ["W", "D", "W", "L", "W"],
    },
    keyFact: "Manchester City have averaged 2.8 goals per match in Champions League knockout stages.",
  },
  {
    id: "match-4",
    league: "Serie A",
    leagueFlag: "🇮🇹",
    homeTeam: "Inter Milan",
    awayTeam: "AC Milan",
    homeLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg",
    date: "2026-06-21",
    time: "18:45",
    status: "UPCOMING",
    probabilities: {
      homeWin: 48,
      draw: 30,
      awayWin: 22,
    },
    aiTip: "Inter Win (DNB)",
    aiConfidence: 72,
    predictedScore: "2-1",
    odds: {
      home: 1.95,
      draw: 3.40,
      away: 3.80,
    },
    form: {
      home: ["W", "D", "W", "L", "W"],
      away: ["L", "W", "W", "D", "W"],
    },
    keyFact: "Inter have won 4 of their last 5 Derby della Madonnina matches in all competitions.",
  },
  {
    id: "match-5",
    league: "Bundesliga",
    leagueFlag: "🇩🇪",
    homeTeam: "Borussia Dortmund",
    awayTeam: "Bayer Leverkusen",
    homeLogo: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg",
    date: "2026-06-20",
    time: "15:30",
    status: "UPCOMING",
    probabilities: {
      homeWin: 33,
      draw: 29,
      awayWin: 38,
    },
    aiTip: "Away Win or Draw (X2)",
    aiConfidence: 75,
    predictedScore: "1-2",
    odds: {
      home: 2.80,
      draw: 3.50,
      away: 2.30,
    },
    form: {
      home: ["D", "W", "L", "W", "W"],
      away: ["W", "W", "D", "W", "W"],
    },
    keyFact: "Bayer Leverkusen have not lost an away match in the league in their last 14 outings.",
  },
  {
    id: "match-6",
    league: "Premier League",
    leagueFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    homeTeam: "Liverpool",
    awayTeam: "Aston Villa",
    homeLogo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    awayLogo: "https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg",
    date: "2026-06-20",
    time: "16:00",
    status: "UPCOMING",
    probabilities: {
      homeWin: 62,
      draw: 22,
      awayWin: 16,
    },
    aiTip: "Liverpool Win",
    aiConfidence: 83,
    predictedScore: "3-1",
    odds: {
      home: 1.55,
      draw: 4.25,
      away: 5.50,
    },
    form: {
      home: ["W", "W", "D", "W", "W"],
      away: ["W", "L", "W", "D", "L"],
    },
    keyFact: "Liverpool have scored 2 or more goals in each of their last 7 matches at Anfield.",
  }
];

export const mockAccuracyTelemetry = [
  { month: "Jan", accuracy: 72.4, betsWon: 124, totalBets: 171, yieldPercent: 11.2 },
  { month: "Feb", accuracy: 74.1, betsWon: 135, totalBets: 182, yieldPercent: 12.8 },
  { month: "Mar", accuracy: 71.8, betsWon: 148, totalBets: 206, yieldPercent: 10.5 },
  { month: "Apr", accuracy: 76.5, betsWon: 163, totalBets: 213, yieldPercent: 15.6 },
  { month: "May", accuracy: 75.2, betsWon: 158, totalBets: 210, yieldPercent: 14.9 },
  { month: "Jun", accuracy: 74.8, betsWon: 89, totalBets: 119, yieldPercent: 14.2 }
];
