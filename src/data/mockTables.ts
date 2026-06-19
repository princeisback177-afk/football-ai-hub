export interface LeagueTeam {
  id: string;
  position: number;
  club: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: string[];
}

export const premierLeagueTable: LeagueTeam[] = [
  { id: "pl-1", position: 1, club: "Arsenal", played: 38, wins: 28, draws: 5, losses: 5, goalsFor: 91, goalsAgainst: 29, goalDifference: 62, points: 89, form: ["W", "W", "W", "W", "W"] },
  { id: "pl-2", position: 2, club: "Manchester City", played: 38, wins: 28, draws: 7, losses: 3, goalsFor: 96, goalsAgainst: 34, goalDifference: 62, points: 91, form: ["W", "W", "W", "W", "W"] },
  { id: "pl-3", position: 3, club: "Liverpool", played: 38, wins: 24, draws: 10, losses: 4, goalsFor: 86, goalsAgainst: 41, goalDifference: 45, points: 82, form: ["W", "D", "W", "L", "W"] },
  { id: "pl-4", position: 4, club: "Aston Villa", played: 38, wins: 20, draws: 8, losses: 10, goalsFor: 76, goalsAgainst: 61, goalDifference: 15, points: 68, form: ["L", "D", "L", "W", "D"] },
  { id: "pl-5", position: 5, club: "Tottenham", played: 38, wins: 20, draws: 6, losses: 12, goalsFor: 74, goalsAgainst: 61, goalDifference: 13, points: 66, form: ["W", "L", "W", "L", "L"] },
];

export const laLigaTable: LeagueTeam[] = [
  { id: "ll-1", position: 1, club: "Real Madrid", played: 38, wins: 29, draws: 8, losses: 1, goalsFor: 87, goalsAgainst: 26, goalDifference: 61, points: 95, form: ["D", "D", "W", "W", "W"] },
  { id: "ll-2", position: 2, club: "Barcelona", played: 38, wins: 26, draws: 7, losses: 5, goalsFor: 79, goalsAgainst: 44, goalDifference: 35, points: 85, form: ["W", "W", "W", "W", "L"] },
  { id: "ll-3", position: 3, club: "Girona", played: 38, wins: 25, draws: 6, losses: 7, goalsFor: 85, goalsAgainst: 46, goalDifference: 39, points: 81, form: ["W", "W", "L", "W", "W"] },
  { id: "ll-4", position: 4, club: "Atletico Madrid", played: 38, wins: 24, draws: 4, losses: 10, goalsFor: 70, goalsAgainst: 43, goalDifference: 27, points: 76, form: ["W", "L", "W", "W", "W"] },
  { id: "ll-5", position: 5, club: "Athletic Club", played: 38, wins: 19, draws: 11, losses: 8, goalsFor: 61, goalsAgainst: 37, goalDifference: 24, points: 68, form: ["W", "W", "L", "D", "W"] },
];

export const championsLeagueTable: LeagueTeam[] = [
  { id: "cl-1", position: 1, club: "Bayern Munich", played: 6, wins: 5, draws: 1, losses: 0, goalsFor: 12, goalsAgainst: 6, goalDifference: 6, points: 16, form: ["W", "D", "W", "W", "W"] },
  { id: "cl-2", position: 2, club: "FC Copenhagen", played: 6, wins: 2, draws: 2, losses: 2, goalsFor: 8, goalsAgainst: 8, goalDifference: 0, points: 8, form: ["W", "D", "L", "W", "L"] },
  { id: "cl-3", position: 3, club: "Galatasaray", played: 6, wins: 1, draws: 2, losses: 3, goalsFor: 10, goalsAgainst: 13, goalDifference: -3, points: 5, form: ["L", "D", "L", "L", "W"] },
  { id: "cl-4", position: 4, club: "Manchester United", played: 6, wins: 1, draws: 1, losses: 4, goalsFor: 12, goalsAgainst: 15, goalDifference: -3, points: 4, form: ["L", "D", "L", "W", "L"] },
];

export const worldCupTable: LeagueTeam[] = [
  { id: "wc-1", position: 1, club: "Argentina", played: 3, wins: 3, draws: 0, losses: 0, goalsFor: 7, goalsAgainst: 1, goalDifference: 6, points: 9, form: ["W", "W", "W", "-", "-"] },
  { id: "wc-2", position: 2, club: "Spain", played: 3, wins: 2, draws: 0, losses: 1, goalsFor: 5, goalsAgainst: 3, goalDifference: 2, points: 6, form: ["L", "W", "W", "-", "-"] },
  { id: "wc-3", position: 3, club: "Japan", played: 3, wins: 1, draws: 0, losses: 2, goalsFor: 3, goalsAgainst: 4, goalDifference: -1, points: 3, form: ["W", "L", "L", "-", "-"] },
  { id: "wc-4", position: 4, club: "Senegal", played: 3, wins: 0, draws: 0, losses: 3, goalsFor: 1, goalsAgainst: 8, goalDifference: -7, points: 0, form: ["L", "L", "L", "-", "-"] },
];
